
(() => {
"use strict";

const $ = s => document.querySelector(s);

const lessons = {
 "Python": {
  title:{ru:"Знакомство с Python",en:"Meet Python"},
  desc:{ru:"Узнай, что такое программа, и напиши свою первую команду.",en:"Learn what a program is and write your first command."},
  code:'print("Hello, world!")',
  question:{ru:"Какая команда выводит текст на экран?",en:"Which command prints text to the screen?"},
  answer:"print"
 },
 "JavaScript": {
  title:{ru:"Первый шаг в JavaScript",en:"Your first JavaScript step"},
  desc:{ru:"Познакомься с командой вывода сообщения в консоль.",en:"Meet the command that prints a message to the console."},
  code:'console.log("Hello, world!");',
  question:{ru:"Как называется команда вывода?",en:"What is the output command called?"},
  answer:"console.log"
 },
 "HTML & CSS": {
  title:{ru:"Твоя первая веб-страница",en:"Your first web page"},
  desc:{ru:"Узнай, какой HTML-тег создаёт главный заголовок.",en:"Learn which HTML tag creates the main heading."},
  code:"<h1>Hello, world!</h1>",
  question:{ru:"Какой тег создаёт заголовок первого уровня?",en:"Which tag creates a level-one heading?"},
  answer:"h1"
 },
 "Kotlin": {
  title:{ru:"Знакомство с Kotlin",en:"Meet Kotlin"},
  desc:{ru:"Выведи первое сообщение с помощью println.",en:"Print your first message using println."},
  code:'println("Hello, world!")',
  question:{ru:"Как называется команда вывода?",en:"What is the output command called?"},
  answer:"println"
 }
};

const dict = {
 ru:{
  eyebrow:"ТВОЙ ПУТЬ В IT",
  hero:'Учись. <span>Создавай.</span><br>Запускай идеи.',
  intro:"Выбери язык программирования — и начни с простого.",
  step1:"ШАГ 01",chooseLanguage:"Выбери язык",
  startLearning:"Начни обучение",easyStart:"Просто начать",
  forWeb:"Для веб-сайтов",makeSites:"Создание сайтов",
  androidApps:"Android-приложения",step2:"ШАГ 02",
  firstMission:"Твоя первая миссия",level1:"Уровень 1",
  lessonTag:"УРОК 01 · 5 МИН",progress:"Твой прогресс",
  startLesson:"Начать урок",helpersEyebrow:"ТВОИ ПОМОЩНИКИ",
  whoHelps:"Кто поможет сегодня?",cat:"Кот",
  catRole:"Проводник для новичков",catDesc:"Основы и первые шаги",
  dog:"Собака",dogRole:"Эксперт по проектам",
  dogDesc:"Идеи, код и отладка",footer:"Твоя идея — твой код.",
  close:"Закрыть",continue:"Продолжить →",lives:"жизней",
  correct:"Верно! Отличная работа.",
  wrong:"Пока неверно. Посмотри на пример ещё раз.",
  locked:"Жизни закончились. Попробуй снова через",
  settings:"Настройки",language:"Язык интерфейса",
  theme:"Тема оформления",assistant:"Помощник",
  restore:"Восстановить жизни (тест)",
  standard:"Стандартная",vip:"VIP (демо)",
  light:"Светлая",dark:"Чёрно-белая",ocean:"Ночная синяя",
  catHelp:"Я Кот 🐱. Помогу освоить основы программирования, объясню термины и дам первые упражнения.",
  dogHelp:"Я Собака 🐶. Помогу спланировать проект, разобраться с ошибками и улучшить код.",
  hint:"Подсказка: ответ — название команды из примера.",
  done:"Готово",error:"Напиши ответ, чтобы проверить его.",
  wait:"До восстановления:"
 },
 en:{
  eyebrow:"YOUR PATH INTO IT",
  hero:'Learn. <span>Create.</span><br>Launch ideas.',
  intro:"Choose a programming language and start with the basics.",
  step1:"STEP 01",chooseLanguage:"Choose a language",
  startLearning:"Start learning",easyStart:"Easy to start",
  forWeb:"For websites",makeSites:"Build websites",
  androidApps:"Android apps",step2:"STEP 02",
  firstMission:"Your first mission",level1:"Level 1",
  lessonTag:"LESSON 01 · 5 MIN",progress:"Your progress",
  startLesson:"Start lesson",helpersEyebrow:"YOUR HELPERS",
  whoHelps:"Who can help today?",cat:"Cat",
  catRole:"Guide for beginners",catDesc:"Basics and first steps",
  dog:"Dog",dogRole:"Project expert",
  dogDesc:"Ideas, code and debugging",
  footer:"Your idea — your code.",
  close:"Close",continue:"Continue →",lives:"lives",
  correct:"Correct! Great work.",
  wrong:"Not quite. Take another look at the example.",
  locked:"No lives left. Try again in",
  settings:"Settings",language:"Interface language",
  theme:"Appearance",assistant:"Helper",
  restore:"Restore lives (test)",
  standard:"Standard",vip:"VIP (demo)",
  light:"Light",dark:"Black & white",ocean:"Night blue",
  catHelp:"I'm Cat 🐱. I'll teach programming basics, explain terms and give you first exercises.",
  dogHelp:"I'm Dog 🐶. I'll help plan projects, debug problems and improve code.",
  hint:"Hint: enter the command name shown in the example.",
  done:"Done",error:"Enter an answer to check it.",
  wait:"Time until refill:"
 }
};

let state = {
 lang:"ru",theme:"dark",helper:"cat",
 vip:false,hearts:3,completed:{},
 lockUntil:0,selected:"Python"
};

try {
 const saved=JSON.parse(localStorage.getItem("niclers-state")||"null");
 if(saved&&typeof saved==="object") state={...state,...saved};
} catch(_) {}

function save(){
 try {
  localStorage.setItem("niclers-state",JSON.stringify(state));
 } catch(_) {}
}

function t(k){return dict[state.lang][k]||k;}

function applyLocale(){
 document.documentElement.lang=state.lang;
 document.querySelectorAll("[data-i18n]").forEach(el=>{
  const key=el.dataset.i18n;
  if(dict[state.lang][key])el.textContent=t(key);
 });
 document.querySelectorAll("[data-i18n-html]").forEach(el=>{
  const key=el.dataset.i18nHtml;
  if(dict[state.lang][key])el.innerHTML=t(key);
 });
}

function maxHearts(){return state.vip?6:3;}

function refillCheck(){
 if(state.lockUntil&&Date.now()>=state.lockUntil){
  state.lockUntil=0;
  state.hearts=maxHearts();
  save();
 }
}

function fmtTime(ms){
 const mins=Math.max(1,Math.ceil(ms/60000));
 return `${Math.floor(mins/60)} ч ${mins%60} мин`;
}

function updateUI(){
 refillCheck();
 $("#hearts-count").textContent=state.hearts;
 const done=state.completed[state.selected]||0;
 $("#progress-label").textContent=state.lang==="ru"
  ?`${done} из 4 уроков`
  :`${done} of 4 lessons`;
 $("#progress-bar").style.width=`${Math.min(100,done*25)}%`;
 const l=lessons[state.selected];
 $("#lesson-title").textContent=l.title[state.lang];
 $("#lesson-description").textContent=l.desc[state.lang];
 const locked=state.lockUntil>Date.now();
 $("#start-lesson").disabled=locked;
 $("#lock-note").hidden=!locked;
 if(locked)$("#lock-note").textContent=`${t("locked")} ${fmtTime(state.lockUntil-Date.now())}`;
 save();
}

let modalMode="";

function openModal(title,eyebrow,html,mode){
 $("#modal-title").textContent=title;
 $("#modal-eyebrow").textContent=eyebrow;
 $("#modal-content").innerHTML=html;
 modalMode=mode;
 $("#modal-backdrop").hidden=false;
 $("#modal-confirm").textContent=mode==="lesson"?t("continue"):t("done");
}

function closeModal(){
 $("#modal-backdrop").hidden=true;
 modalMode="";
}

function startLesson(){
 refillCheck();
 if(state.lockUntil>Date.now()){
  updateUI();
  return;
 }
 const l=lessons[state.selected];
 const safeCode=l.code.replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;");
 openModal(
  l.title[state.lang],
  t("lessonTag"),
  `<p>${l.desc[state.lang]}</p><div class="lesson-code">${safeCode}</div><p>${l.question[state.lang]}</p><input class="answer-input" id="lesson-answer" autocomplete="off" placeholder="..." /><div class="feedback" id="lesson-feedback" aria-live="polite"></div>`,
  "lesson"
 );
 setTimeout(()=>$("#lesson-answer")?.focus(),0);
}

function checkAnswer(){
 const field=$("#lesson-answer");
 if(!field)return;
 const answer=field.value.trim().toLowerCase().replace(/[();<>]/g,"");
 if(!answer){
  $("#lesson-feedback").textContent=t("error");
  return;
 }
 if(answer===lessons[state.selected].answer.toLowerCase()){
  state.completed[state.selected]=Math.min(4,(state.completed[state.selected]||0)+1);
  save();
  updateUI();
  $("#lesson-feedback").textContent=t("correct");
  modalMode="result";
  $("#modal-confirm").textContent=t("done");
 }else{
  state.hearts=Math.max(0,state.hearts-1);
  if(state.hearts===0)state.lockUntil=Date.now()+60*60*1000;
  save();
  updateUI();
  $("#lesson-feedback").textContent=state.hearts?t("wrong"):`${t("locked")} ${fmtTime(60*60*1000)}`;
  modalMode="result";
  $("#modal-confirm").textContent=t("done");
 }
}

function helper(which){
 state.helper=which;
 save();
 openModal(
  which==="cat"?t("cat"):t("dog"),
  "NICLERS",
  `<p>${which==="cat"?t("catHelp"):t("dogHelp")}</p>`,
  "info"
 );
}

function settings(){
 const html=`<div class="settings-grid">
 <div><label for="setting-lang">${t("language")}</label>
 <select class="answer-input" id="setting-lang">
 <option value="ru">Русский</option><option value="en">English</option>
 </select></div>
 <div><label for="setting-theme">${t("theme")}</label>
 <select class="answer-input" id="setting-theme">
 <option value="dark">${t("dark")}</option>
 <option value="light">${t("light")}</option>
 <option value="ocean">${t("ocean")}</option>
 </select></div>
 <div><label for="setting-helper">${t("assistant")}</label>
 <select class="answer-input" id="setting-helper">
 <option value="cat">${t("cat")}</option>
 <option value="dog">${t("dog")}</option>
 </select></div>
 <div><label for="setting-vip">VIP</label>
 <select class="answer-input" id="setting-vip">
 <option value="false">${t("standard")}</option>
 <option value="true">${t("vip")}</option>
 </select></div>
 <button class="secondary-button" id="restore-hearts">${t("restore")}</button>
 <p>VIP и восстановление здесь демонстрационные: оплаты и серверной проверки пока нет.</p>
 </div>`;

 openModal(t("settings"),"NICLERS",html,"settings");

 $("#setting-lang").value=state.lang;
 $("#setting-theme").value=state.theme;
 $("#setting-helper").value=state.helper;
 $("#setting-vip").value=String(state.vip);

 $("#setting-lang").addEventListener("change",e=>{
  state.lang=e.target.value;
  applyLocale();
  updateUI();
 });

 $("#setting-theme").addEventListener("change",e=>{
  state.theme=e.target.value;
  document.body.className=state.theme==="dark"?"":`theme-${state.theme}`;
  save();
 });

 $("#setting-helper").addEventListener("change",e=>{
  state.helper=e.target.value;
  save();
 });

 $("#setting-vip").addEventListener("change",e=>{
  state.vip=e.target.value==="true";
  state.hearts=Math.min(maxHearts(),state.hearts);
  save();
  updateUI();
 });

 $("#restore-hearts").addEventListener("click",()=>{
  state.hearts=maxHearts();
  state.lockUntil=0;
  save();
  updateUI();
 });
}

function init(){
 document.querySelectorAll(".language-card").forEach(btn=>{
  btn.addEventListener("click",()=>{
   state.selected=btn.dataset.language;
   document.querySelectorAll(".language-card").forEach(c=>
    c.classList.toggle("selected",c===btn)
   );
   save();
   updateUI();
  });
 });

 document.querySelectorAll(".helper-card").forEach(btn=>{
  btn.addEventListener("click",()=>helper(btn.dataset.helper));
 });

 $("#start-lesson")?.addEventListener("click",startLesson);
 $("#settings-open")?.addEventListener("click",settings);
 $("#modal-close")?.addEventListener("click",closeModal);
 $("#modal-cancel")?.addEventListener("click",closeModal);

 $("#modal-backdrop")?.addEventListener("click",e=>{
  if(e.target.id==="modal-backdrop")closeModal();
 });

 $("#modal-confirm")?.addEventListener("click",()=>{
  if(modalMode==="lesson")checkAnswer();
  else closeModal();
 });

 document.addEventListener("keydown",e=>{
  if(e.key==="Escape"&&$("#modal-backdrop")&&!$("#modal-backdrop").hidden)closeModal();
 });

 document.body.className=state.theme==="dark"?"":`theme-${state.theme}`;
 applyLocale();

 document.querySelectorAll(".language-card").forEach(c=>
  c.classList.toggle("selected",c.dataset.language===state.selected)
 );

 updateUI();
 setInterval(()=>{if(state.lockUntil)updateUI();},30000);
}

if(document.readyState==="loading"){
 document.addEventListener("DOMContentLoaded",init,{once:true});
}else{
 init();
}

})();
