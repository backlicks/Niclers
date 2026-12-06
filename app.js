import { lessons } from './lessons.js';

const $ = (selector) => document.querySelector(selector);
const state = {
  selected: 'Python',
  theme: 'dark',
  hearts: 3,
  lockUntil: 0,
  progress: { Python: 0, JavaScript: 0, 'HTML & CSS': 0, Kotlin: 0 }
};
try {
  const saved = JSON.parse(localStorage.getItem('niclers-v03') || 'null');
  if (saved && typeof saved === 'object') {
    state.selected = lessons[saved.selected] ? saved.selected : state.selected;
    state.theme = ['dark','light','ocean'].includes(saved.theme) ? saved.theme : 'dark';
    state.hearts = Number.isInteger(saved.hearts) ? Math.max(0, Math.min(3, saved.hearts)) : 3;
    state.lockUntil = Number.isFinite(saved.lockUntil) ? saved.lockUntil : 0;
    if (saved.progress && typeof saved.progress === 'object') {
      for (const language of Object.keys(lessons)) {
        const value = Number(saved.progress[language]);
        state.progress[language] = Number.isFinite(value) ? Math.max(0, Math.min(30, value)) : 0;
      }
    }
  }
} catch (_) {}

const examples = {
  'JavaScript': `const name = "Niclers";\nconsole.log("Привет, " + name + "!");`,
  'Python': `name = "Niclers"\nprint("Привет, " + name + "!")`,
  'HTML & CSS': `<!doctype html>\n<html lang="ru">\n<head>\n  <meta charset="UTF-8">\n  <style>\n    body { font-family: Arial; padding: 24px; }\n    h1 { color: #222; }\n    p { color: #555; }\n  </style>\n</head>\n<body>\n  <h1>Привет, Niclers!</h1>\n  <p>Это твоя первая страница.</p>\n</body>\n</html>`,
  'Kotlin': `fun main() {\n    val name = "Niclers"\n    println("Привет, $name!")\n}`
};
const runnerUrls = {
  Python: 'https://www.online-python.com/',
  Kotlin: 'https://play.kotlinlang.org/'
};
let currentLessonIndex = 0;
let quizPassed = false;
let currentScreen = 'home';
let activeCodeLanguage = 'JavaScript';
let savedProjects = {};
let autosaveTimer = null;
let lastSavedCode = '';
try {
  const stored = JSON.parse(localStorage.getItem('niclers-code-lab-v04') || '{}');
  if (stored && typeof stored === 'object' && !Array.isArray(stored)) {
    for (const language of Object.keys(examples)) {
      if (typeof stored[language] === 'string') savedProjects[language] = stored[language];
    }
  }
} catch (_) {}

function save() {
  try { localStorage.setItem('niclers-v03', JSON.stringify(state)); } catch (_) {}
}
function saveProjects() {
  try { localStorage.setItem('niclers-code-lab-v04', JSON.stringify(savedProjects)); } catch (_) {}
}
function isLocked() {
  if (state.lockUntil && Date.now() >= state.lockUntil) {
    state.lockUntil = 0;
    state.hearts = 3;
    save();
  }
  return state.lockUntil > Date.now();
}
function setScreen(name) {
  currentScreen = name;
  document.querySelectorAll('.screen').forEach(el => el.classList.toggle('active', el.id === `screen-${name}`));
  document.querySelectorAll('.nav-tab').forEach(el => el.classList.toggle('active', el.dataset.screen === name));
  if (name === 'learn') renderCourse();
  if (name === 'home') renderHome();
  if (name === 'code') loadCodeProject(activeCodeLanguage);
  window.scrollTo(0, 0);
}
function renderHearts() { $('#hearts-count').textContent = state.hearts; }
function renderHome() {
  const done = state.progress[state.selected] || 0;
  $('#home-course-title').textContent = state.selected;
  $('#home-course-progress').textContent = `Урок ${Math.min(done + 1, 30)} из 30 · ${Math.round(done / 30 * 100)}% пройдено`;
  $('#home-progress-bar').style.width = `${done / 30 * 100}%`;
  document.querySelectorAll('.language-card').forEach(card => card.classList.toggle('selected', card.dataset.language === state.selected));
  renderHearts();
}
function renderCourse() {
  const list = lessons[state.selected];
  const done = state.progress[state.selected] || 0;
  const locked = isLocked();
  $('#course-title').textContent = state.selected;
  $('#course-progress').textContent = `${done} из 30 уроков пройдено`;
  $('#course-progress-bar').style.width = `${done / 30 * 100}%`;
  $('#lesson-list').innerHTML = list.map((lesson, index) => {
    const unlocked = index <= done && !locked;
    const complete = index < done;
    return `<button class="lesson-row ${complete ? 'complete' : ''}" data-lesson="${index}" ${unlocked ? '' : 'disabled'}>
      <span class="lesson-number">${complete ? '✓' : String(index + 1).padStart(2, '0')}</span>
      <span class="lesson-row-copy"><b>${escapeHTML(lesson.title)}</b><small>${complete ? 'Пройдено' : unlocked ? 'Доступен' : 'Сначала пройди предыдущий урок'}</small></span>
      <span class="lesson-arrow">${unlocked ? '→' : '🔒'}</span>
    </button>`;
  }).join('');
}
function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
}
function openLesson(index) {
  const list = lessons[state.selected];
  if (isLocked() || !Number.isInteger(index) || index < 0 || index >= list.length || index > (state.progress[state.selected] || 0)) return;
  currentLessonIndex = index;
  quizPassed = false;
  const lesson = list[index];
  $('#lesson-number').textContent = `УРОК ${String(index + 1).padStart(2, '0')} · 30`;
  $('#lesson-title').textContent = lesson.title;
  $('#lesson-step-label').textContent = 'Сначала изучи материал';
  $('#lesson-explanation').textContent = lesson.explanation;
  $('#lesson-code').textContent = lesson.code;
  $('#lesson-hint').textContent = 'Прочитай объяснение и разберись с примером. Когда будешь готов, переходи к мини-тесту.';
  $('#quiz-panel').classList.add('hidden');
  $('#go-to-quiz').classList.remove('hidden');
  $('#quiz-answer').value = '';
  $('#quiz-feedback').textContent = '';
  $('#check-answer').classList.remove('hidden');
  $('#next-lesson').classList.add('hidden');
  setScreen('lesson');
}
function normalizeAnswer(value) {
  return value.trim().toLowerCase().replace(/\s+/g, ' ');
}
function showQuiz() {
  const lesson = lessons[state.selected][currentLessonIndex];
  $('#quiz-question').textContent = lesson.question;
  $('#quiz-panel').classList.remove('hidden');
  $('#go-to-quiz').classList.add('hidden');
  $('#lesson-step-label').textContent = 'Теперь проверь, что понял';
  $('#quiz-answer').focus();
}
function checkAnswer() {
  if (quizPassed) return;
  const lesson = lessons[state.selected][currentLessonIndex];
  const value = normalizeAnswer($('#quiz-answer').value);
  if (!value) {
    $('#quiz-feedback').textContent = 'Сначала введи ответ.';
    return;
  }
  const accepted = [lesson.answer, lesson.accepted].map(normalizeAnswer);
  if (accepted.includes(value)) {
    quizPassed = true;
    state.progress[state.selected] = Math.max(state.progress[state.selected], currentLessonIndex + 1);
    save();
    renderHearts();
    $('#quiz-feedback').textContent = 'Верно! Отличная работа. Урок пройден.';
    $('#check-answer').classList.add('hidden');
    $('#next-lesson').classList.remove('hidden');
    $('#next-lesson').textContent = currentLessonIndex === 29 ? 'К списку уроков' : 'Следующий урок →';
  } else {
    state.hearts = Math.max(0, state.hearts - 1);
    if (state.hearts === 0) state.lockUntil = Date.now() + 60 * 60 * 1000;
    save();
    renderHearts();
    $('#quiz-feedback').textContent = state.hearts > 0 ? 'Пока неверно. Перечитай объяснение и попробуй ещё раз.' : 'Жизни закончились. Уроки заблокированы на 1 час. Можно восстановить их в демо-настройках.';
  }
}
function selectLanguage(language) {
  if (!lessons[language]) return;
  state.selected = language;
  save();
  renderHome();
  if (currentScreen === 'learn') renderCourse();
}
function applyTheme() {
  document.body.className = state.theme === 'dark' ? '' : `theme-${state.theme}`;
  $('#setting-theme').value = state.theme;
}

function setAutosaveStatus(message, stateName = 'saved') {
  const status = $('#autosave-status');
  if (!status) return;
  status.textContent = message;
  status.dataset.state = stateName;
}
function saveCurrentCodeNow() {
  if (autosaveTimer) {
    clearTimeout(autosaveTimer);
    autosaveTimer = null;
  }
  const editor = $('#code-editor');
  if (!editor) return false;
  const code = editor.value;
  savedProjects[activeCodeLanguage] = code;
  try {
    localStorage.setItem('niclers-code-lab-v04', JSON.stringify(savedProjects));
    lastSavedCode = code;
    setAutosaveStatus('Автосохранение включено · сохранено', 'saved');
    return true;
  } catch (error) {
    setAutosaveStatus('Не удалось сохранить · проверь память устройства', 'error');
    return false;
  }
}
function persistCurrentCode() {
  const editor = $('#code-editor');
  if (!editor) return;
  const code = editor.value;
  savedProjects[activeCodeLanguage] = code;
  if (code === lastSavedCode) {
    setAutosaveStatus('Автосохранение включено · сохранено', 'saved');
    return;
  }
  setAutosaveStatus('Сохранение…', 'saving');
  if (autosaveTimer) clearTimeout(autosaveTimer);
  autosaveTimer = setTimeout(saveCurrentCodeNow, 350);
}
function loadCodeProject(language) {
  if (language !== activeCodeLanguage && $('#code-editor')) saveCurrentCodeNow();
  activeCodeLanguage = language;
  $('#code-language').value = language;
  const code = typeof savedProjects[language] === 'string' ? savedProjects[language] : examples[language];
  $('#code-editor').value = code;
  lastSavedCode = code;
  $('#code-output').textContent = 'Здесь появится результат выполнения.';
  $('#runner-status').textContent = 'Готов к запуску';
  $('#html-preview-wrap').classList.toggle('hidden', language !== 'HTML & CSS');
  setAutosaveStatus(savedProjects[language] !== undefined ? 'Автосохранение включено · сохранено' : 'Новый проект · сохранится автоматически', 'saved');
}
function setOutput(message, status = 'Готово') {
  $('#code-output').textContent = message;
  $('#runner-status').textContent = status;
}
function runJavaScript(code) {
  const frame = document.createElement('iframe');
  frame.setAttribute('sandbox', 'allow-scripts');
  frame.className = 'hidden';
  document.body.appendChild(frame);
  const payload = JSON.stringify(code).replace(/</g, '\\u003c');
  frame.srcdoc = `<!doctype html><meta charset="utf-8"><script>
    const send = (value) => parent.postMessage({type:"niclers-output", value:String(value)}, "*");
    const oldLog = console.log;
    console.log = (...args) => send(args.map(v => typeof v === "object" ? JSON.stringify(v) : String(v)).join(" "));
    console.error = (...args) => send("Ошибка: " + args.join(" "));
    try { (new Function(${payload}))(); } catch (error) { send(error.name + ": " + error.message); }
    parent.postMessage({type:"niclers-done"}, "*");
  <\/script>`;
  const messages = [];
  const listener = (event) => {
    if (event.source !== frame.contentWindow || !event.data || !String(event.data.type).startsWith('niclers-')) return;
    if (event.data.type === 'niclers-output') messages.push(event.data.value);
    if (event.data.type === 'niclers-done') {
      window.removeEventListener('message', listener);
      frame.remove();
      setOutput(messages.join('\n') || 'Код выполнен. В консоль ничего не выведено.', 'Выполнено');
    }
  };
  window.addEventListener('message', listener);
  setTimeout(() => {
    if (document.body.contains(frame)) {
      window.removeEventListener('message', listener);
      frame.remove();
      setOutput(messages.join('\n') || 'Время выполнения истекло или код не вывел результат.', 'Остановлено');
    }
  }, 5000);
}
function runHtml(code) {
  $('#html-preview').srcdoc = code;
  setOutput('Страница обновлена в окне предпросмотра.', 'Предпросмотр готов');
}
async function runCode() {
  const language = activeCodeLanguage;
  const code = $('#code-editor').value;
  if (!code.trim()) {
    setOutput('Сначала напиши код.', 'Пустой редактор');
    return;
  }
  persistCurrentCode();
  if (language === 'JavaScript') {
    setOutput('Выполняю JavaScript…', 'Запуск');
    runJavaScript(code);
    return;
  }
  if (language === 'HTML & CSS') {
    runHtml(code);
    return;
  }
  const url = runnerUrls[language];
  const message = language === 'Python'
    ? 'Python-код сохранён. Скопируй его и вставь во внешний компилятор. Для запуска нужен интернет.'
    : 'Kotlin-код сохранён. Скопируй его и вставь в Kotlin Playground. Для запуска нужен интернет.';
  setOutput(message, 'Внешний компилятор');
  const link = $('#external-runner-link');
  link.href = url;
  link.textContent = language === 'Python' ? 'Открыть Python-компилятор →' : 'Открыть Kotlin Playground →';
  link.classList.remove('hidden');
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(code).then(() => {
      $('#code-output').textContent = message + '\\nКод скопирован в буфер обмена.';
    }).catch(() => {});
  }
}
function init() {
  document.querySelectorAll('.language-card').forEach(card => card.addEventListener('click', () => selectLanguage(card.dataset.language)));
  document.querySelectorAll('.nav-tab').forEach(tab => tab.addEventListener('click', () => setScreen(tab.dataset.screen)));
  $('#settings-top').addEventListener('click', () => setScreen('settings'));
  $('#continue-learning').addEventListener('click', () => setScreen('learn'));
  $('#learn-back').addEventListener('click', () => setScreen('home'));
  $('#lesson-back').addEventListener('click', () => setScreen('learn'));
  $('#lesson-list').addEventListener('click', event => {
    const button = event.target.closest('[data-lesson]');
    if (button && !button.disabled) openLesson(Number(button.dataset.lesson));
  });
  $('#go-to-quiz').addEventListener('click', showQuiz);
  $('#check-answer').addEventListener('click', checkAnswer);
  $('#quiz-answer').addEventListener('keydown', event => { if (event.key === 'Enter') checkAnswer(); });
  $('#next-lesson').addEventListener('click', () => {
    if (currentLessonIndex < 29) openLesson(currentLessonIndex + 1);
    else setScreen('learn');
  });
  $('#setting-theme').addEventListener('change', event => {
    state.theme = event.target.value;
    applyTheme();
    save();
  });
  $('#setting-lang').addEventListener('change', event => {
    if (event.target.value === 'en') {
      event.target.value = 'ru';
      alert('English interface will be added in a later update. Сейчас доступен русский интерфейс.');
    }
  });
  $('#restore-hearts').addEventListener('click', () => {
    state.hearts = 3;
    state.lockUntil = 0;
    save();
    renderHearts();
    alert('Три жизни восстановлены (демо).');
  });
  $('#code-language').addEventListener('change', event => loadCodeProject(event.target.value));
  $('#code-example').addEventListener('click', () => {
    $('#code-editor').value = examples[activeCodeLanguage];
    persistCurrentCode();
    saveCurrentCodeNow();
    setOutput('Пример загружен. Можешь изменить его и запустить.', 'Пример');
  });
  $('#code-editor').addEventListener('input', persistCurrentCode);
  $('#code-editor').addEventListener('blur', saveCurrentCodeNow);
  $('#save-code').addEventListener('click', () => {
    const saved = saveCurrentCodeNow();
    setOutput(saved ? 'Проект сохранён на этом устройстве.' : 'Не удалось сохранить проект. Проверь свободное место.', saved ? 'Сохранено' : 'Ошибка сохранения');
  });
  $('#clear-code').addEventListener('click', () => {
    $('#code-editor').value = '';
    persistCurrentCode();
    saveCurrentCodeNow();
    setOutput('Редактор очищен.', 'Очищено');
  });
  $('#run-code').addEventListener('click', runCode);
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'hidden') saveCurrentCodeNow();
  });
  window.addEventListener('pagehide', saveCurrentCodeNow);
  window.addEventListener('beforeunload', saveCurrentCodeNow);
  applyTheme();
  renderHome();
  renderCourse();
  loadCodeProject(activeCodeLanguage);
}
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init, { once: true });
else init();
