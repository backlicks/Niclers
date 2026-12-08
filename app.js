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
let projects = [];
let activeProjectId = null;
let catHintLevel = 0;
let codeEditorInitialized = false;
let activeRunToken = 0;
try {
  const stored = JSON.parse(localStorage.getItem('niclers-code-lab-v04') || '{}');
  if (stored && typeof stored === 'object' && !Array.isArray(stored)) savedProjects = stored;
} catch (_) {}
try {
  const storedProjects = JSON.parse(localStorage.getItem('niclers-projects-v08') || 'null');
  if (Array.isArray(storedProjects)) projects = storedProjects.filter(project => project && typeof project.id === 'string' && typeof project.name === 'string' && examples[project.language] && typeof project.code === 'string');
  activeProjectId = localStorage.getItem('niclers-active-project-v08');
} catch (_) {}
if (!projects.length) {
  Object.keys(examples).forEach(language => {
    if (typeof savedProjects[language] === 'string' && savedProjects[language].length) {
      projects.push({ id: `legacy-${language.replace(/[^a-z]/gi, '').toLowerCase()}`, name: `${language} проект`, language, code: savedProjects[language], updatedAt: Date.now() });
    }
  });
}
if (!projects.length) projects.push({ id: 'project-default', name: 'Мой первый проект', language: 'JavaScript', code: examples.JavaScript, updatedAt: Date.now() });
if (!projects.some(project => project.id === activeProjectId)) activeProjectId = projects[0].id;

function save() {
  try { localStorage.setItem('niclers-v03', JSON.stringify(state)); } catch (_) {}
}
function setAutosaveStatus(message, failed = false) {
  const status = $('#autosave-status');
  if (!status) return;
  status.textContent = message;
  status.classList.toggle('save-error', failed);
}
function saveProjects() {
  try {
    localStorage.setItem('niclers-code-lab-v04', JSON.stringify(savedProjects));
    setAutosaveStatus('✓ Сохранено на устройстве');
    return true;
  } catch (_) {
    setAutosaveStatus('Не удалось сохранить', true);
    return false;
  }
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

function getActiveProject() {
  return projects.find(project => project.id === activeProjectId) || projects[0];
}
function persistProjectCollection() {
  try {
    localStorage.setItem('niclers-projects-v08', JSON.stringify(projects));
    localStorage.setItem('niclers-active-project-v08', activeProjectId || '');
    localStorage.setItem('niclers-code-lab-v04', JSON.stringify(savedProjects));
    renderProjectManager();
    return true;
  } catch (_) {
    setAutosaveStatus('Не удалось сохранить проекты', true);
    return false;
  }
}
function renderProjectManager() {
  const list = $('#project-list');
  if (!list) return;
  list.replaceChildren();
  const count = $('#project-count');
  if (count) count.textContent = `${projects.length} ${projects.length === 1 ? 'проект' : projects.length < 5 ? 'проекта' : 'проектов'}`;
  projects.forEach(project => {
    const item = document.createElement('article');
    item.className = `project-item${project.id === activeProjectId ? ' active' : ''}`;
    const open = document.createElement('button');
    open.type = 'button'; open.className = 'project-open';
    open.innerHTML = `<b></b><small></small>`;
    open.querySelector('b').textContent = project.name;
    open.querySelector('small').textContent = project.language;
    open.setAttribute('aria-current', project.id === activeProjectId ? 'true' : 'false');
    open.addEventListener('click', () => openProject(project.id));
    const rename = document.createElement('button');
    rename.type = 'button'; rename.className = 'project-action'; rename.textContent = '✎'; rename.setAttribute('aria-label', `Переименовать ${project.name}`);
    rename.addEventListener('click', () => renameProject(project.id));
    const remove = document.createElement('button');
    remove.type = 'button'; remove.className = 'project-action'; remove.textContent = '×'; remove.setAttribute('aria-label', `Удалить ${project.name}`);
    remove.addEventListener('click', () => deleteProject(project.id));
    item.append(open, rename, remove); list.append(item);
  });
}
function openProject(id) {
  persistCurrentCode();
  const project = projects.find(item => item.id === id);
  if (!project) return;
  activeProjectId = id;
  codeEditorInitialized = false;
  loadCodeProject(project.language);
  persistProjectCollection();
}
function createProject() {
  persistCurrentCode();
  const suggested = `Проект ${projects.length + 1}`;
  const name = window.prompt('Название нового проекта:', suggested);
  if (name === null) return;
  const cleanName = name.trim().slice(0, 40);
  if (!cleanName) { window.alert('Название не должно быть пустым.'); return; }
  const project = { id: `p-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`, name: cleanName, language: activeCodeLanguage, code: examples[activeCodeLanguage], updatedAt: Date.now() };
  projects.unshift(project); activeProjectId = project.id;
  codeEditorInitialized = false;
  loadCodeProject(project.language); persistProjectCollection();
  setOutput(`Создан проект «${cleanName}».`, 'Проект создан');
}
function renameProject(id) {
  const project = projects.find(item => item.id === id); if (!project) return;
  const name = window.prompt('Новое название проекта:', project.name);
  if (name === null) return;
  const cleanName = name.trim().slice(0, 40);
  if (!cleanName) { window.alert('Название не должно быть пустым.'); return; }
  project.name = cleanName; project.updatedAt = Date.now(); persistProjectCollection();
}
function deleteProject(id) {
  const project = projects.find(item => item.id === id); if (!project) return;
  if (projects.length === 1) { window.alert('Нельзя удалить последний проект. Сначала создай другой.'); return; }
  if (!window.confirm(`Удалить проект «${project.name}»? Это действие нельзя отменить.`)) return;
  projects = projects.filter(item => item.id !== id);
  if (activeProjectId === id) { activeProjectId = projects[0].id; codeEditorInitialized = false; loadCodeProject(projects[0].language); }
  persistProjectCollection();
}
function loadCodeProject(language) {
  if (codeEditorInitialized) persistCurrentCode();
  const project = getActiveProject();
  if (project && examples[language]) project.language = language;
  activeCodeLanguage = project && examples[project.language] ? project.language : language;
  catHintLevel = 0;
  $('#code-language').value = activeCodeLanguage;
  $('#external-runner-link').classList.add('hidden');
  $('#code-editor').value = project ? project.code : (typeof savedProjects[activeCodeLanguage] === 'string' ? savedProjects[activeCodeLanguage] : examples[activeCodeLanguage]);
  codeEditorInitialized = true;
  $('#code-output').textContent = 'Здесь появится результат выполнения.';
  $('#runner-status').textContent = 'Готов к запуску';
  $('#cat-hint-text').textContent = 'Я готов помочь! Нажми «Подсказка», если застрял.';
  $('#html-preview-wrap').classList.toggle('hidden', activeCodeLanguage !== 'HTML & CSS');
  renderProjectManager();
}
function persistCurrentCode() {
  const editor = $('#code-editor');
  if (!editor || !activeCodeLanguage) return false;
  const project = getActiveProject();
  if (project) { project.code = editor.value; project.language = activeCodeLanguage; project.updatedAt = Date.now(); }
  savedProjects[activeCodeLanguage] = editor.value;
  const ok = persistProjectCollection();
  if (ok) setAutosaveStatus('✓ Сохранено на устройстве');
  return ok;
}
function getCatHint(language, code, level) {
  const text = code.toLowerCase();
  const hints = {
    'JavaScript': [
      'Начни с console.log(...), чтобы увидеть результат в консоли.',
      text.includes('console.log') ? 'Проверь, что внутри console.log стоят круглые скобки, а текст заключён в кавычки.' : 'Попробуй добавить console.log("Привет!"); — так JavaScript выведет сообщение.',
      'Пример: const name = "Мир"; затем console.log("Привет, " + name);. Измени текст и запусти снова.'
    ],
    'Python': [
      'Для вывода текста на экран в Python используется команда print(...).',
      text.includes('print') ? 'Проверь скобки после print и кавычки вокруг обычного текста.' : 'Добавь строку print("Привет!") и посмотри, что появится в результате.',
      'Пример: name = "Мир" на одной строке, а print("Привет, " + name) — на следующей.'
    ],
    'HTML & CSS': [
      'HTML задаёт структуру страницы: например, <h1> — заголовок, <p> — абзац.',
      text.includes('<style') ? 'CSS-код должен находиться внутри <style>...</style> или отдельного CSS-файла.' : 'Попробуй добавить блок <style>...</style> внутри <head>, чтобы задать оформление.',
      'Собери простую страницу: <h1>Мой сайт</h1> и <p>Первый текст</p> внутри <body>...</body>.'
    ],
    'Kotlin': [
      'В Kotlin программа обычно начинается с fun main() { ... }.',
      text.includes('println') ? 'Для вывода текста используй println("Привет!"). Проверь кавычки и скобки.' : 'Добавь println("Привет!") внутрь функции main.',
      'Пример: fun main() { println("Привет, мир!") }. Не забудь закрывающую фигурную скобку }.'
    ]
  };
  return hints[language][Math.min(level, 2)];
}
function showCatHint() {
  const hint = getCatHint(activeCodeLanguage, $('#code-editor').value, catHintLevel % 3);
  $('#cat-hint-text').textContent = hint;
  catHintLevel = (catHintLevel + 1) % 3;
}
function setOutput(message, status = 'Готово') {
  $('#code-output').textContent = message;
  $('#runner-status').textContent = status;
}
function runJavaScript(code) {
  const runToken = ++activeRunToken;
  const frame = document.createElement('iframe');
  frame.setAttribute('sandbox', 'allow-scripts');
  frame.setAttribute('title', 'Изолированный запуск JavaScript');
  frame.className = 'hidden';
  document.body.appendChild(frame);
  const payload = JSON.stringify(code).replace(/</g, '\\u003c');
  frame.srcdoc = `<!doctype html><meta charset="utf-8"><script>
    const send = (type, value) => parent.postMessage({type:"niclers-" + type, value:String(value)}, "*");
    const format = (value) => {
      if (typeof value === "string") return value;
      if (value instanceof Error) return value.name + ": " + value.message;
      try { const json = JSON.stringify(value); return json === undefined ? String(value) : json; }
      catch (_) { return String(value); }
    };
    ["log", "info", "warn", "error", "debug"].forEach((method) => {
      console[method] = (...args) => send(method, args.map(format).join(" "));
    });
    window.addEventListener("error", (event) => send("error", (event.message || "Ошибка выполнения") + (event.lineno ? " (строка " + event.lineno + ")" : "")));
    window.addEventListener("unhandledrejection", (event) => send("error", "Отклонённое Promise: " + format(event.reason)));
    (async () => {
      try {
        const execute = new Function("return (async () => {" + ${payload} + "})()");
        await execute();
      } catch (error) { send("error", format(error)); }
      finally { send("done", ""); }
    })();
  <\\/script>`;
  const messages = [];
  const listener = (event) => {
    if (event.source !== frame.contentWindow || !event.data || !String(event.data.type).startsWith('niclers-')) return;
    const type = event.data.type.slice('niclers-'.length);
    if (type === 'done') {
      window.removeEventListener('message', listener);
      frame.remove();
      if (runToken === activeRunToken) {
        setOutput(messages.join('\n') || 'Код выполнен. В консоль ничего не выведено.', messages.some(line => line.startsWith('Ошибка:')) ? 'Есть ошибки' : 'Выполнено');
      }
      return;
    }
    const prefixes = { error: 'Ошибка: ', warn: 'Предупреждение: ', info: 'Информация: ', debug: 'Отладка: ' };
    const line = (prefixes[type] || '') + event.data.value;
    messages.push(line);
    if (runToken === activeRunToken) {
      $('#code-output').textContent = messages.join('\n');
      $('#runner-status').textContent = type === 'error' ? 'Есть ошибки' : 'Выполняется…';
    }
  };
  window.addEventListener('message', listener);
  setTimeout(() => {
    if (document.body.contains(frame)) {
      window.removeEventListener('message', listener);
      frame.remove();
      if (runToken === activeRunToken) setOutput(messages.join('\n') || 'Время выполнения истекло. Возможно, программа зациклилась.', 'Остановлено по тайм-ауту');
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
      $('#code-output').textContent = message + '\nКод скопирован в буфер обмена.';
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
  $('#code-language').addEventListener('change', event => { if (examples[event.target.value]) { persistCurrentCode(); loadCodeProject(event.target.value); persistProjectCollection(); } });
  $('#new-project').addEventListener('click', createProject);
  $('#clear-console').addEventListener('click', () => setOutput('Консоль очищена.', 'Очищена'));
  $('#code-example').addEventListener('click', () => {
    $('#code-editor').value = examples[activeCodeLanguage];
    persistCurrentCode();
    setOutput('Пример загружен. Можешь изменить его и запустить.', 'Пример');
  });
  $('#code-editor').addEventListener('input', () => { setAutosaveStatus('Сохраняю…'); persistCurrentCode(); });
  $('#cat-hint-button').addEventListener('click', showCatHint);
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden') persistCurrentCode(); });
  window.addEventListener('pagehide', persistCurrentCode);
  $('#save-code').addEventListener('click', () => {
    persistCurrentCode();
    setOutput('Проект сохранён на этом устройстве.', 'Сохранено');
  });
  $('#clear-code').addEventListener('click', () => {
    $('#code-editor').value = '';
    persistCurrentCode();
    setOutput('Редактор очищен.', 'Очищено');
  });
  $('#run-code').addEventListener('click', runCode);
  applyTheme();
  renderHome();
  renderCourse();
  loadCodeProject(getActiveProject().language);
  persistProjectCollection();
}
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init, { once: true });
else init();
