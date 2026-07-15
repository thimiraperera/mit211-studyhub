/* ============================================================
   MIT211 STUDY HUB — application engine
   Vanilla JS, no dependencies, fully offline.
   ============================================================ */

(function(){
"use strict";

/* ---------------------------------------------------------------
   0. CONSTANTS
   --------------------------------------------------------------- */
const STORAGE_KEY = "mit211-studyhub-v1";
const LEVEL_XP = 150;
const BOX_INTERVAL_DAYS = [0, 1, 2, 4, 7, 14]; // Leitner box -> days until due again

const BADGES = [
  { id:"first_card",   icon:"leaf",      name:"First Steps",   desc:"Review your first flashcard" },
  { id:"perfect_quiz",  icon:"target",    name:"Quiz Whiz",     desc:"Score 100% on a lecture quiz" },
  { id:"streak_3",     icon:"flame",     name:"Warming Up",    desc:"3-day study streak" },
  { id:"streak_7",     icon:"bolt",      name:"On Fire",       desc:"7-day study streak" },
  { id:"five_lectures",icon:"book",      name:"Getting Somewhere", desc:"Complete 5 lectures" },
  { id:"ten_lectures", icon:"bookOpen",  name:"Almost There",  desc:"Complete 10 lectures" },
  { id:"all_complete", icon:"trophy",    name:"Course Cleared",desc:"Complete all 15 lectures" },
  { id:"comeback",     icon:"sun",       name:"Comeback Kid",  desc:"Return after a break" },
  { id:"night_owl",    icon:"moon",      name:"Night Owl",     desc:"Study between midnight-4am" },
  { id:"bookworm",     icon:"refresh",   name:"Bookworm",      desc:"Review 50 flashcards total" },
  { id:"exam_ready",   icon:"award",     name:"Exam Ready",    desc:"Complete Exam Mode once" },
  { id:"audio_first",  icon:"volume",    name:"Audiophile",    desc:"Finish listening to a lecture" },
  { id:"audio_all",    icon:"volume",    name:"All Ears",      desc:"Finish listening to all 15 lectures" },
];

/* ---------------------------------------------------------------
   1. STATE
   --------------------------------------------------------------- */
let STATE = null;

function defaultState(){
  return {
    xp: 0,
    streak: 0,
    lastVisitDate: null,
    badges: {},
    outcomesDone: {},
    lectures: {},
    examHistory: [],
    totalCardsReviewed: 0,
    createdAt: todayStr(),
  };
}

function loadState(){
  try{
    const raw = localStorage.getItem(STORAGE_KEY);
    STATE = raw ? Object.assign(defaultState(), JSON.parse(raw)) : defaultState();
  }catch(e){ STATE = defaultState(); }
}
function saveState(){
  try{ localStorage.setItem(STORAGE_KEY, JSON.stringify(STATE)); }catch(e){}
}
function lecState(num){
  if(!STATE.lectures[num]) STATE.lectures[num] = { complete:false, cards:{}, quizBest:0, quizAttempts:0, audio:{listened:false, position:0, lastPlayedAt:0} };
  if(!STATE.lectures[num].audio) STATE.lectures[num].audio = {listened:false, position:0, lastPlayedAt:0};
  return STATE.lectures[num];
}

function saveAudioPosition(num, seconds){
  const st = lecState(num);
  st.audio.position = seconds;
  st.audio.lastPlayedAt = Date.now();
  saveState();
}

function markAudioListened(num){
  const st = lecState(num);
  if(st.audio.listened) return;
  st.audio.listened = true;
  st.audio.position = 0;
  saveState();
  addXP(25, `finished listening to Lecture ${num}`);
  confettiBurst(60);
  checkBadges();
}

function findContinueListening(){
  let best = null;
  LECTURES.forEach(lec=>{
    const st = lecState(lec.lectureNumber);
    if(st.audio.position > 5 && !st.audio.listened){
      if(!best || st.audio.lastPlayedAt > best.st.audio.lastPlayedAt) best = {lec, st};
    }
  });
  return best;
}

function todayStr(d){ d = d||new Date(); return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0"); }
function daysBetween(a,b){ return Math.round((new Date(b) - new Date(a)) / 86400000); }

/* ---------------------------------------------------------------
   2. GAMIFICATION
   --------------------------------------------------------------- */
function levelInfo(xp){
  const level = Math.floor(xp/LEVEL_XP)+1;
  const into = xp % LEVEL_XP;
  return { level, into, need: LEVEL_XP, pct: Math.round((into/LEVEL_XP)*100) };
}

function addXP(amount, reason){
  const before = levelInfo(STATE.xp).level;
  STATE.xp += amount;
  saveState();
  refreshHeader();
  const after = levelInfo(STATE.xp).level;
  toast(`+${amount} XP — ${reason}`, "bolt");
  if(after > before){
    setTimeout(()=> toast(`Level up! You're now level ${after}`, "sparkle"), 500);
    confettiBurst(60);
  }
  checkBadges();
}

function touchStreak(){
  const today = todayStr();
  if(STATE.lastVisitDate === today){ /* already counted today */ }
  else if(STATE.lastVisitDate){
    const gap = daysBetween(STATE.lastVisitDate, today);
    if(gap === 1){ STATE.streak += 1; }
    else if(gap > 1){
      if(gap >= 3) awardBadge("comeback");
      STATE.streak = 1;
    }
    STATE.lastVisitDate = today;
    saveState();
  } else {
    STATE.streak = 1;
    STATE.lastVisitDate = today;
    saveState();
  }
  const hour = new Date().getHours();
  if(hour >= 0 && hour < 4) awardBadge("night_owl");
  checkBadges();
}

function awardBadge(id){
  if(STATE.badges[id]) return;
  STATE.badges[id] = true;
  saveState();
  const b = BADGES.find(x=>x.id===id);
  if(b){ setTimeout(()=>{ toast(`Badge earned: ${b.name}`, b.icon); confettiBurst(40); }, 300); }
}

function checkBadges(){
  if(STATE.streak >= 3) awardBadge("streak_3");
  if(STATE.streak >= 7) awardBadge("streak_7");
  if(STATE.totalCardsReviewed >= 1) awardBadge("first_card");
  if(STATE.totalCardsReviewed >= 50) awardBadge("bookworm");
  const completedCount = Object.values(STATE.lectures).filter(l=>l.complete).length;
  if(completedCount >= 5) awardBadge("five_lectures");
  if(completedCount >= 10) awardBadge("ten_lectures");
  if(completedCount >= 15) awardBadge("all_complete");
  const audioListenedCount = Object.values(STATE.lectures).filter(l=>l.audio && l.audio.listened).length;
  if(audioListenedCount >= 1) awardBadge("audio_first");
  if(audioListenedCount >= 15) awardBadge("audio_all");
  saveState();
}

/* ---------------------------------------------------------------
   3. UTILITIES
   --------------------------------------------------------------- */
function esc(str){
  return String(str).replace(/[&<>"']/g, c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
}
function escapeRegex(s){ return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"); }
function shuffle(arr){
  const a = arr.slice();
  for(let i=a.length-1;i>0;i--){ const j = Math.floor(Math.random()*(i+1)); [a[i],a[j]]=[a[j],a[i]]; }
  return a;
}
function sample(arr, n){ return shuffle(arr).slice(0, n); }
function normalize(s){ return String(s).toLowerCase().trim().replace(/[^\w\s]/g,"").replace(/\s+/g," "); }
function byLecture(num){ return LECTURES.find(l=>l.lectureNumber === Number(num)); }
function qs(sel, root){ return (root||document).querySelector(sel); }
function qsa(sel, root){ return Array.from((root||document).querySelectorAll(sel)); }

function highlightTerms(text, terms){
  if(!terms || !terms.length) return esc(text);
  const sorted = [...terms].sort((a,b)=>b.term.length-a.term.length);
  const pattern = sorted.map(t=>escapeRegex(t.term)).join("|");
  let re;
  try{ re = new RegExp("\\b(" + pattern + ")\\b","gi"); } catch(e){ return esc(text); }
  const escaped = esc(text);
  const used = new Set();
  return escaped.replace(re, (match)=>{
    const t = sorted.find(t=>t.term.toLowerCase() === match.toLowerCase());
    if(!t) return match;
    if(used.has(t.term)) return match;
    used.add(t.term);
    return `<span class="term" data-term="${esc(t.term)}">${match}</span>`;
  });
}

function computeLectureProgress(num){
  const lec = byLecture(num);
  const st = lecState(num);
  if(st.complete) return 100;
  const outcomesTotal = lec.learningOutcomes.length || 1;
  let outcomesDone = 0;
  for(let i=0;i<lec.learningOutcomes.length;i++){ if(STATE.outcomesDone[num+"-"+i]) outcomesDone++; }
  const outcomesRatio = outcomesDone / outcomesTotal;

  const cardsTotal = lec.flashcards.length || 1;
  let mastered = 0;
  for(const k in st.cards){ if(st.cards[k].box >= 3) mastered++; }
  const cardsRatio = mastered / cardsTotal;

  const quizRatio = (st.quizBest || 0) / 100;
  const audioRatio = st.audio.listened ? 1 : 0;

  const pct = Math.round((outcomesRatio*0.2 + cardsRatio*0.3 + quizRatio*0.35 + audioRatio*0.15) * 100);
  return Math.max(0, Math.min(99, pct)); // cap at 99 until explicitly marked complete
}

/* ---------------------------------------------------------------
   4. TOASTS + CONFETTI + TOOLTIP
   --------------------------------------------------------------- */
function toast(msg, iconName){
  const layer = document.getElementById("toast-layer");
  const t = document.createElement("div");
  t.className = "toast";
  t.innerHTML = `<span>${icon(iconName||"sparkle")}</span><span>${esc(msg)}</span>`;
  layer.appendChild(t);
  setTimeout(()=> t.remove(), 3000);
}

function confettiBurst(count){
  const layer = document.getElementById("confetti-layer");
  const colors = ["#0d9488","#f59e0b","#ef6a53","#3b7cf6","#ffffff"];
  for(let i=0;i<count;i++){
    const p = document.createElement("div");
    p.className = "confetti-piece";
    const size = 6 + Math.random()*7;
    p.style.left = (Math.random()*100)+"vw";
    p.style.width = size+"px";
    p.style.height = (size*0.4)+"px";
    p.style.background = colors[Math.floor(Math.random()*colors.length)];
    p.style.animationDuration = (1.6 + Math.random()*1.6)+"s";
    p.style.animationDelay = (Math.random()*0.3)+"s";
    layer.appendChild(p);
    setTimeout(()=>p.remove(), 3600);
  }
}

let tooltipEl;
function setupTooltip(){
  tooltipEl = document.getElementById("tooltip-layer");
  document.addEventListener("pointerover", (e)=>{
    const t = e.target.closest(".term");
    if(!t) return;
    showTooltipFor(t);
  });
  document.addEventListener("pointerout", (e)=>{
    const t = e.target.closest(".term");
    if(!t) return;
    tooltipEl.style.display = "none";
  });
  document.addEventListener("pointermove", (e)=>{
    if(tooltipEl.style.display === "block"){
      positionTooltip(e.clientX, e.clientY);
    }
  });
}
function showTooltipFor(termEl){
  const termName = termEl.dataset.term;
  const num = termEl.closest("[data-lecture]") ? termEl.closest("[data-lecture]").dataset.lecture : currentLectureNum;
  const lec = byLecture(num || currentLectureNum);
  if(!lec) return;
  const t = lec.keyTerms.find(k=>k.term === termName);
  if(!t) return;
  const simpleMode = STATE.simpleMode;
  tooltipEl.innerHTML = simpleMode
    ? `<b>${esc(t.term)}</b>${esc(t.simple)}<div class="tt-simple">${esc(t.definition)}</div>`
    : `<b>${esc(t.term)}</b>${esc(t.definition)}<div class="tt-simple">${icon("lightbulb")} ${esc(t.simple)}</div>`;
  tooltipEl.style.display = "block";
  const rect = termEl.getBoundingClientRect();
  positionTooltip(rect.left + rect.width/2, rect.top);
}
function positionTooltip(x,y){
  const pad = 14;
  let left = x + 12, top = y + 16;
  const w = tooltipEl.offsetWidth || 280, h = tooltipEl.offsetHeight || 80;
  if(left + w > window.innerWidth - pad) left = window.innerWidth - w - pad;
  if(top + h > window.innerHeight - pad) top = y - h - 16;
  tooltipEl.style.left = left+"px";
  tooltipEl.style.top = top+"px";
}

let currentLectureNum = null;

/* ---------------------------------------------------------------
   5. ROUTER
   --------------------------------------------------------------- */
const Router = {
  parse(){ return location.hash.replace(/^#\/?/, "").split("/").filter(Boolean); },
  go(hash){
    if(location.hash === hash){ render(); } else { location.hash = hash; }
  }
};
window.Router = Router;

function render(){
  const parts = Router.parse();
  const view = document.getElementById("view");
  let html = "";
  currentLectureNum = null;

  if(parts.length === 0 || parts[0] === "dashboard"){
    html = viewDashboard();
  } else if(parts[0] === "lecture" && parts[1]){
    currentLectureNum = Number(parts[1]);
    html = viewLecture(currentLectureNum, parts[2] || "notes");
  } else if(parts[0] === "review"){
    html = viewReview();
  } else if(parts[0] === "exam"){
    html = viewExam();
  } else {
    html = viewNotFound();
  }

  view.innerHTML = html;
  view.classList.remove("view-enter");
  void view.offsetWidth;
  view.classList.add("view-enter");
  window.scrollTo({top:0, behavior:"instant" in window ? "instant" : "auto"});
  postRenderHooks(parts);
}

/* ---------------------------------------------------------------
   6. HEADER
   --------------------------------------------------------------- */
function refreshHeader(){
  const li = levelInfo(STATE.xp);
  const xpPill = document.getElementById("xp-pill");
  if(xpPill) xpPill.innerHTML = `${icon("bolt")} Lv.${li.level} &middot; ${STATE.xp} XP`;
  const streakPill = document.getElementById("streak-pill");
  if(streakPill) streakPill.innerHTML = `<span class="flame-wrap">${icon("flame")}</span> ${STATE.streak}`;
  const themeBtn = document.getElementById("theme-toggle-btn");
  if(themeBtn) themeBtn.innerHTML = document.documentElement.dataset.theme === "light" ? icon("sun") : icon("moon");
  const simpleBtn = document.getElementById("simple-toggle-btn");
  if(simpleBtn){ simpleBtn.innerHTML = icon("brain"); simpleBtn.style.color = STATE.simpleMode ? "var(--primary)" : ""; }
  const examBtn = document.getElementById("exam-mode-btn");
  if(examBtn && !examBtn.innerHTML) examBtn.innerHTML = `${icon("target")} Exam Mode`;
  const backToTop = document.getElementById("back-to-top");
  if(backToTop && !backToTop.innerHTML) backToTop.innerHTML = icon("arrowUp");
}

/* ---------------------------------------------------------------
   7. DASHBOARD VIEW
   --------------------------------------------------------------- */
function viewDashboard(){
  const li = levelInfo(STATE.xp);
  const completedCount = Object.values(STATE.lectures).filter(l=>l.complete).length;
  const dueCards = collectDueCards().length;
  const audioListenedCount = Object.values(STATE.lectures).filter(l=>l.audio && l.audio.listened).length;
  const continueListening = findContinueListening();

  const ringsRow = LECTURES.map((lec, i)=>{
    const pct = computeLectureProgress(lec.lectureNumber);
    const st = lecState(lec.lectureNumber);
    return `<div class="quest-card ${st.complete?'complete':''}" style="animation-delay:${i*0.03}s" data-action="go-lecture" data-arg="${lec.lectureNumber}">
      ${st.complete ? `<div class="done-ribbon">${icon("check")} DONE</div>` : ""}
      <div class="quest-top">
        <div>
          <div class="quest-num">LECTURE ${String(lec.lectureNumber).padStart(2,"0")}</div>
          <div class="quest-title">${esc(lec.title)}</div>
        </div>
        <div class="quest-ring">${ringSVG(pct, 54)}</div>
      </div>
      <div class="quest-meta">
        <span>${icon("book")} ${lec.keyTerms.length} terms</span>
        <span>${icon("layers")} ${lec.flashcards.length} cards</span>
        <span>${icon("helpCircle")} ${lec.quizQuestions.length} Qs</span>
        ${st.audio.listened ? `<span>${icon("volume")} Listened</span>` : ""}
      </div>
    </div>`;
  }).join("");

  const badgesRow = BADGES.map(b=>{
    const earned = !!STATE.badges[b.id];
    return `<div class="badge ${earned?'earned':''}" title="${esc(b.desc)}">
      <div class="badge-icon">${icon(b.icon, "icon-lg")}</div>
      <div>${esc(b.name)}</div>
    </div>`;
  }).join("");

  return `
  <div class="crumbs"><span>${icon("home")} Dashboard</span></div>
  <div class="dash-banner" id="dash-banner"><img src="images/hero-illustration.png" alt="" onerror="this.closest('.dash-banner').style.display='none'"></div>
  <div class="hero">
    <div class="hero-card">
      <div class="hero-top">
        <div class="level-badge"><b>${li.level}</b><span>LEVEL</span></div>
        <div>
          <h1 class="hero-title">Welcome back — let's make it stick.</h1>
          <div class="hero-sub">${completedCount}/15 lectures cleared · ${STATE.streak}-day streak · ${dueCards} card${dueCards===1?"":"s"} due for review</div>
        </div>
      </div>
      <div class="xpbar-wrap">
        <div class="xpbar-label"><span>${li.into} / ${li.need} XP to level ${li.level+1}</span><span>${STATE.xp} XP total</span></div>
        <div class="xpbar"><div class="xpbar-fill" style="width:${li.pct}%"></div></div>
      </div>
      <div class="stat-row">
        <div class="stat-chip"><b>${completedCount}</b><small>Lectures done</small></div>
        <div class="stat-chip"><b>${STATE.streak} ${icon("flame")}</b><small>Day streak</small></div>
        <div class="stat-chip"><b>${STATE.totalCardsReviewed}</b><small>Cards reviewed</small></div>
        <div class="stat-chip"><b>${audioListenedCount}</b><small>Lectures listened</small></div>
        <div class="stat-chip"><b>${STATE.examHistory.length}</b><small>Exams taken</small></div>
      </div>
    </div>
    <div class="side-actions">
      ${continueListening ? `<div class="action-card">
        <h3>${icon("volume")} Continue listening</h3>
        <p>Pick up Lecture ${continueListening.lec.lectureNumber} right where you left off.</p>
        <button class="btn primary block" data-action="go-lecture" data-arg="${continueListening.lec.lectureNumber}">Resume Lecture ${continueListening.lec.lectureNumber}</button>
      </div>` : ""}
      <div class="action-card">
        <h3>${icon("dice")} Bored? Surprise me</h3>
        <p>One random flashcard, quiz question, or fun fact. Takes 15 seconds.</p>
        <button class="btn primary block" data-action="surprise-me">Surprise me</button>
      </div>
      <div class="action-card">
        <h3>${icon("refresh")} Cards due today: ${dueCards}</h3>
        <p>Spaced-repetition review — the cards your brain is about to forget.</p>
        <button class="btn amber block" data-action="go-review" ${dueCards===0?"disabled":""}>Review now</button>
      </div>
      <div class="action-card">
        <h3>${icon("target")} Exam Mode</h3>
        <p>Randomized questions pulled from all 15 lectures. See your weak spots.</p>
        <button class="btn pink block" data-action="go-exam">Start mock exam</button>
      </div>
    </div>
  </div>

  <div class="section-heading"><h2>${icon("award")} Badges</h2></div>
  <div class="badges-strip">${badgesRow}</div>

  <div class="section-heading"><h2>${icon("bookOpen")} All lectures</h2></div>
  <div class="quest-grid">${ringsRow}</div>

  <div class="footer-note">MIT211 · Information Technology Fundamentals · your progress is saved locally in this browser</div>
  `;
}

function ringSVG(percent, size){
  const r = (size/2)-5, c = 2*Math.PI*r, offset = c*(1-percent/100);
  return `<svg class="ring" width="${size}" height="${size}" viewBox="0 0 ${size} ${size}">
    <circle class="bg" cx="${size/2}" cy="${size/2}" r="${r}"></circle>
    <circle class="fg" cx="${size/2}" cy="${size/2}" r="${r}" stroke-dasharray="${c.toFixed(1)}" stroke-dashoffset="${offset.toFixed(1)}"></circle>
    <text x="${size/2}" y="${size/2+4}" text-anchor="middle" class="ring-label" transform="rotate(90 ${size/2} ${size/2})">${percent}%</text>
  </svg>`;
}

/* ---------------------------------------------------------------
   8. LECTURE VIEW
   --------------------------------------------------------------- */
function viewLecture(num, tab){
  const lec = byLecture(num);
  if(!lec) return viewNotFound();
  const st = lecState(num);

  const tabs = [
    {id:"notes", label:`${icon("fileText")} Notes`},
    {id:"glossary", label:`${icon("tag")} Glossary`},
    {id:"flashcards", label:`${icon("layers")} Flashcards`},
    {id:"quiz", label:`${icon("helpCircle")} Quiz`},
  ];
  const tabsHtml = tabs.map(t=>`<div class="tab ${tab===t.id?'active':''}" data-action="go-lecture-tab" data-arg="${num}|${t.id}">${t.label}</div>`).join("");

  let body = "";
  if(tab === "glossary") body = renderGlossary(lec);
  else if(tab === "flashcards") body = renderFlashcardsTab(lec, num);
  else if(tab === "quiz") body = renderQuizTab(lec, num);
  else body = renderNotesTab(lec, num, st);

  const prevNum = num>1 ? num-1 : null;
  const nextNum = num<15 ? num+1 : null;

  return `
  <div class="lecture-view">
  <div class="crumbs"><a data-action="go-dashboard">${icon("home")} Dashboard</a> <span>/</span> <span>Lecture ${num}</span></div>
  <div data-lecture="${num}">
    <div class="lecture-head">
      <div>
        <div class="lecture-tag">LECTURE ${String(num).padStart(2,"0")} / 15</div>
        <h1>${esc(lec.title)}</h1>
      </div>
      <div style="display:flex; gap:10px; align-items:center;">
        <div class="simple-toggle">
          ELI5 mode
          <div class="switch ${STATE.simpleMode?'on':''}" data-action="toggle-simple"><div class="knob"></div></div>
        </div>
        <button class="btn ${st.complete?'ghost':'primary'}" data-action="mark-complete" data-arg="${num}" ${st.complete?"disabled":""}>${st.complete? icon("check")+" Completed" : "Mark lecture complete (+60 XP)"}</button>
      </div>
    </div>

    ${renderAudioPlayer(num)}

    <div class="tabs">${tabsHtml}</div>
    ${body}

    <div style="display:flex; justify-content:space-between; margin-top:30px;">
      ${prevNum ? `<button class="btn ghost" data-action="go-lecture" data-arg="${prevNum}">${icon("chevronLeft")} Lecture ${prevNum}</button>` : "<span></span>"}
      ${nextNum ? `<button class="btn ghost" data-action="go-lecture" data-arg="${nextNum}">Lecture ${nextNum} ${icon("chevronRight")}</button>` : "<span></span>"}
    </div>
  </div>
  </div>
  `;
}

function renderAudioPlayer(num){
  const audioFile = "audio/lecture-" + String(num).padStart(2,"0") + ".mp3";
  const st = lecState(num);
  return `<div class="audio-player" id="audio-player-${num}">
    <div class="audio-player-icon">${icon("volume")}</div>
    <div class="audio-player-body">
      <div class="audio-player-label" id="audio-label-${num}">Listen to this lecture${st.audio.listened ? ` &middot; ${icon("checkCircle")} listened` : ""}</div>
      <audio id="audio-el-${num}" controls preload="metadata" style="width:100%;" src="${audioFile}" onerror="this.closest('.audio-player').style.display='none'"></audio>
    </div>
  </div>`;
}

function wireAudioPlayer(num){
  const audioEl = document.getElementById("audio-el-" + num);
  if(!audioEl) return;
  const st = lecState(num);
  let lastSaved = st.audio.position;

  // Some browsers fire a spurious timeupdate at t=0 while a source is still loading,
  // *before* loadedmetadata. Don't arm the save-listeners until metadata has genuinely
  // loaded, otherwise that spurious event clobbers the saved resume position with 0.
  audioEl.addEventListener("loadedmetadata", ()=>{
    if(st.audio.position > 5 && audioEl.duration && st.audio.position < audioEl.duration - 3){
      audioEl.currentTime = st.audio.position;
      lastSaved = st.audio.position;
    }
    audioEl.addEventListener("timeupdate", ()=>{
      if(Math.abs(audioEl.currentTime - lastSaved) > 4){
        lastSaved = audioEl.currentTime;
        saveAudioPosition(num, audioEl.currentTime);
      }
    });
    audioEl.addEventListener("pause", ()=>{
      if(!audioEl.ended) saveAudioPosition(num, audioEl.currentTime);
    });
  }, {once:true});

  audioEl.addEventListener("ended", ()=>{
    markAudioListened(num);
    const label = document.getElementById("audio-label-" + num);
    if(label) label.innerHTML = `Listen to this lecture &middot; ${icon("checkCircle")} listened`;
  });
}

function renderNotesTab(lec, num, st){
  const outcomes = lec.learningOutcomes.map((o,i)=>{
    const done = !!STATE.outcomesDone[num+"-"+i];
    return `<div class="outcome-item ${done?'done':''}" data-action="toggle-outcome" data-arg="${num}|${i}">
      <div class="chk">${done?icon("check"):""}</div><span class="txt">${esc(o)}</span>
    </div>`;
  }).join("");

  const sections = lec.sections.map((s, idx)=>{
    const used = new Set();
    const bullets = s.bullets.map(b=>`<li>${renderBullet(b, lec.keyTerms, used)}</li>`).join("");
    const example = s.example ? `<div class="lec-example"><b>${icon("lightbulb")} WORKED EXAMPLE</b>${highlightTermsShared(s.example, lec.keyTerms, used)}</div>` : "";
    return `<div class="lec-section" style="animation-delay:${Math.min(idx*0.05, 0.6)}s">
      <div class="lec-section-head"><h3>${esc(s.heading)}</h3></div>
      <div class="lec-section-body"><ul>${bullets}</ul>${example}</div>
    </div>`;
  }).join("");

  const facts = (lec.importantFacts||[]).map(f=>`<div class="fact-chip">${icon("pin")} ${esc(f)}</div>`).join("");

  return `
  <div class="outcomes-box">
    <h3>${icon("target")} Learning outcomes — tap what you've got</h3>
    ${outcomes}
  </div>

  <div class="mnemonic-box"><b>${icon("magnet")} MEMORY TRICK</b>${esc(lec.mnemonic)}</div>

  ${sections}

  ${facts ? `<div class="section-heading"><h2>${icon("pin")} Facts worth memorizing</h2></div><div class="facts-grid">${facts}</div>` : ""}

  <div class="mnemonic-box" style="border-color:var(--info); background:linear-gradient(120deg, color-mix(in srgb, var(--info) 14%, var(--surface)), var(--surface));">
    <b style="color:var(--info);">${icon("fileText")} TL;DR SUMMARY</b>${esc(lec.summary)}
  </div>
  `;
}

// Bullets that open with a short "Label:" lead-in get it set on its own line,
// so a dense bullet can be scanned without reading it end to end.
const BULLET_LABEL_RE = /^([A-Z][A-Za-z0-9 /&'’-]{1,30}):\s+(?=\S)/;

function renderBullet(text, terms, usedSet){
  const m = text.match(BULLET_LABEL_RE);
  if(!m) return highlightTermsShared(text, terms, usedSet);
  const rest = text.slice(m[0].length);
  return `<span class="b-label">${esc(m[1])}</span>${highlightTermsShared(rest, terms, usedSet)}`;
}

function highlightTermsShared(text, terms, usedSet){
  if(!terms || !terms.length) return esc(text);
  const sorted = [...terms].sort((a,b)=>b.term.length-a.term.length);
  const pattern = sorted.map(t=>escapeRegex(t.term)).join("|");
  let re;
  try{ re = new RegExp("\\b(" + pattern + ")\\b","gi"); } catch(e){ return esc(text); }
  const escaped = esc(text);
  return escaped.replace(re, (match)=>{
    const t = sorted.find(t=>t.term.toLowerCase() === match.toLowerCase());
    if(!t) return match;
    if(usedSet.has(t.term)) return match;
    usedSet.add(t.term);
    return `<span class="term" data-term="${esc(t.term)}">${match}</span>`;
  });
}

function renderGlossary(lec){
  const cards = lec.keyTerms.map(t=>`
    <div class="fact-chip" style="border-left-color:var(--primary);">
      <b style="font-family:var(--font-display); color:var(--primary-dark); font-size:.85rem;">${esc(t.term)}</b><br>
      ${STATE.simpleMode ? `${esc(t.simple)}<br><i style="color:var(--text-faint); font-size:.82rem;">${esc(t.definition)}</i>` : `${esc(t.definition)}<br><i style="color:var(--text-faint); font-size:.82rem;">${icon("lightbulb")} ${esc(t.simple)}</i>`}
    </div>`).join("");
  return `<div class="facts-grid" style="margin-top:10px;">${cards}</div>`;
}

/* ---------------------------------------------------------------
   9. FLASHCARDS
   --------------------------------------------------------------- */
let fcSession = null;

function renderFlashcardsTab(lec, num){
  if(!fcSession || fcSession.kind !== "lecture" || fcSession.label !== `Lecture ${num}`){
    startFlashcardSession(lec.flashcards.map((c,i)=>({lectureNum:num, cardIdx:i, front:c.front, back:c.back})), `Lecture ${num}`, "lecture");
  }
  return `<div id="fc-root"></div>`;
}

function startFlashcardSession(deck, label, kind){
  fcSession = { deck: shuffle(deck), index:0, flipped:false, label, kind: kind||"lecture", correctCount:0 };
}

function renderFlashcardArea(){
  if(!fcSession || fcSession.deck.length === 0){
    return `<div class="empty-state">
      <div class="empty-illustration"><img src="images/empty-state.png" alt="" onerror="this.closest('.empty-illustration').style.display='none'"></div>
      <div class="em-icon">${icon("sparkle")}</div>No cards due right now — you're all caught up!
    </div>`;
  }
  if(fcSession.index >= fcSession.deck.length){
    return `<div class="result-card">
      <div class="result-score">${icon("checkCircle", "icon-xl")}</div>
      <div class="result-msg">Deck finished — ${fcSession.label}. Reviewed ${fcSession.deck.length} cards.</div>
      <button class="btn primary" data-action="restart-flashcards">Study again</button>
      <button class="btn ghost" data-action="go-dashboard">Back to dashboard</button>
    </div>`;
  }
  const item = fcSession.deck[fcSession.index];
  const st = lecState(item.lectureNum);
  const box = (st.cards[item.cardIdx] && st.cards[item.cardIdx].box) || 0;
  const dots = [0,1,2,3,4].map(i=>`<div class="fc-box-dot ${i<=box?'filled':''}"></div>`).join("");

  return `
  <div class="fc-wrap">
    <div class="fc-progress">${fcSession.label} · card ${fcSession.index+1} / ${fcSession.deck.length}</div>
    <div class="flashcard ${fcSession.flipped?'flipped':''}" data-action="flip-card">
      <div class="flashcard-inner">
        <div class="flashcard-face front"><span class="fc-kicker">QUESTION</span>${esc(item.front)}<span class="fc-hint">tap to flip</span></div>
        <div class="flashcard-face back"><span class="fc-kicker">ANSWER</span>${esc(item.back)}<span class="fc-hint">tap to flip back</span></div>
      </div>
    </div>
    <div class="fc-box-track">${dots}</div>
    <div class="fc-controls">
      <button class="btn" style="border-color:var(--danger); color:var(--danger);" data-action="fc-answer" data-arg="no">${icon("refresh")} Still learning</button>
      <button class="btn" style="border-color:var(--primary); color:var(--primary);" data-action="fc-answer" data-arg="yes">${icon("checkCircle")} Got it!</button>
    </div>
  </div>`;
}

function flipCurrentCard(){
  if(!fcSession) return;
  fcSession.flipped = !fcSession.flipped;
  const mount = document.getElementById("fc-root") || document.getElementById("review-root");
  if(mount) mount.innerHTML = renderFlashcardArea();
}

function answerCurrentCard(knewIt){
  if(!fcSession || fcSession.index >= fcSession.deck.length) return;
  const item = fcSession.deck[fcSession.index];
  const st = lecState(item.lectureNum);
  if(!st.cards[item.cardIdx]) st.cards[item.cardIdx] = { box:0, due: todayStr() };
  const c = st.cards[item.cardIdx];
  c.box = knewIt ? Math.min(5, c.box+1) : Math.max(0, c.box-1);
  const days = BOX_INTERVAL_DAYS[Math.min(c.box, BOX_INTERVAL_DAYS.length-1)];
  const due = new Date(); due.setDate(due.getDate()+days);
  c.due = todayStr(due);

  STATE.totalCardsReviewed++;
  saveState();
  addXP(knewIt?6:3, knewIt?"flashcard mastered":"flashcard reviewed");

  fcSession.index++;
  fcSession.flipped = false;
  const mount = document.getElementById("fc-root") || document.getElementById("review-root");
  if(mount) mount.innerHTML = renderFlashcardArea();
  refreshHeader();
}

function collectDueCards(){
  const today = todayStr();
  const due = [];
  for(const lec of LECTURES){
    const st = lecState(lec.lectureNumber);
    lec.flashcards.forEach((c,i)=>{
      const rec = st.cards[i];
      if(!rec || rec.due <= today){
        due.push({ lectureNum: lec.lectureNumber, cardIdx: i, front:c.front, back:c.back });
      }
    });
  }
  return due;
}

function viewReview(){
  const due = collectDueCards();
  if(!fcSession || fcSession.kind !== "review") startFlashcardSession(sample(due, Math.min(30, due.length)), "Spaced Review", "review");
  return `
  <div class="crumbs"><a data-action="go-dashboard">${icon("home")} Dashboard</a> <span>/</span> <span>Spaced Review</span></div>
  <div class="section-heading"><h2>${icon("refresh")} Cards due for review</h2></div>
  <div id="review-root"></div>
  `;
}

/* ---------------------------------------------------------------
   10. QUIZ ENGINE
   --------------------------------------------------------------- */
let quizSession = null;

function buildQuizQuestions(lec){
  return lec.quizQuestions.map(q=>Object.assign({sourceLecture: lec.lectureNumber}, q));
}

function renderQuizTab(lec, num){
  if(!quizSession || quizSession.mode !== "lecture" || quizSession.lectureNum !== num){
    startQuiz(shuffle(buildQuizQuestions(lec)), "lecture", num);
  }
  return `<div id="quiz-root"></div>`;
}

function startQuiz(questions, mode, lectureNum){
  quizSession = { questions, index:0, score:0, mode, lectureNum, answered:false, breakdown:{} };
}

function renderQuizArea(){
  if(!quizSession) return "";
  if(quizSession.index >= quizSession.questions.length){
    return renderQuizResults();
  }
  const total = quizSession.questions.length;
  const q = quizSession.questions[quizSession.index];
  const pct = Math.round((quizSession.index/total)*100);

  let optionsHtml = "";
  if(q.type === "fillblank"){
    optionsHtml = `<div class="quiz-fill">
      <input type="text" id="fillblank-input" placeholder="type your answer..." autocomplete="off">
      <button class="btn primary" data-action="submit-fillblank">Check</button>
    </div>`;
  } else {
    const opts = q.options && q.options.length ? q.options : ["True","False"];
    optionsHtml = `<div class="quiz-options">${opts.map(o=>`<button class="quiz-opt" data-action="answer-option" data-arg="${esc(o)}">${esc(o)}</button>`).join("")}</div>`;
  }

  return `
  <div class="quiz-progressbar"><div style="width:${pct}%"></div></div>
  <div class="quiz-card">
    <div class="quiz-qtype">${q.type === "mcq" ? "Multiple choice" : q.type === "truefalse" ? "True or false" : "Fill in the blank"} ${quizSession.mode==="exam" ? "· Lecture "+q.sourceLecture : ""}</div>
    <div class="quiz-question">${esc(q.question)}</div>
    ${optionsHtml}
    <div class="quiz-feedback" id="quiz-feedback"></div>
    <div class="quiz-footer">
      <span class="quiz-score-live">Score: ${quizSession.score} / ${quizSession.index}</span>
      <button class="btn primary" id="quiz-next-btn" data-action="quiz-next" style="display:none;">Next question ${icon("chevronRight")}</button>
    </div>
  </div>`;
}

function submitAnswer(given){
  if(!quizSession || quizSession.answered) return;
  const q = quizSession.questions[quizSession.index];
  const correct = q.type === "fillblank" ? normalize(given) === normalize(q.answer) : given === q.answer;
  quizSession.answered = true;
  if(correct) quizSession.score++;

  if(quizSession.mode === "exam"){
    const l = q.sourceLecture;
    if(!quizSession.breakdown[l]) quizSession.breakdown[l] = {correct:0,total:0};
    quizSession.breakdown[l].total++;
    if(correct) quizSession.breakdown[l].correct++;
  }

  addXP(correct?8:2, correct?"correct answer":"nice try");

  if(q.type !== "fillblank"){
    qsa(".quiz-opt").forEach(btn=>{
      btn.classList.add("disabled");
      if(btn.textContent === q.answer) btn.classList.add("correct");
      else if(btn.dataset.arg === given && !correct) btn.classList.add("wrong");
    });
  }
  const fb = document.getElementById("quiz-feedback");
  fb.className = "quiz-feedback show " + (correct?"right":"wrong");
  fb.innerHTML = `${correct? icon("checkCircle")+" Correct!" : icon("xCircle")+" Not quite — correct answer: <b>"+esc(q.answer)+"</b>"}<br><span style="color:var(--text-dim); font-size:.85rem;">${esc(q.explanation)}</span>`;
  const nextBtn = document.getElementById("quiz-next-btn");
  if(nextBtn) nextBtn.style.display = "inline-flex";
  const liveScore = document.querySelector(".quiz-score-live");
  if(liveScore) liveScore.textContent = `Score: ${quizSession.score} / ${quizSession.index+1}`;
}

function quizNext(){
  if(!quizSession) return;
  quizSession.index++;
  quizSession.answered = false;
  rerenderQuizMount();
}

function rerenderQuizMount(){
  const mount = document.getElementById("quiz-root") || document.getElementById("exam-root");
  if(mount) mount.innerHTML = renderQuizArea();
}

function renderQuizResults(){
  const total = quizSession.questions.length;
  const pct = total ? Math.round((quizSession.score/total)*100) : 0;
  let msg = pct >= 80 ? icon("flame")+" Excellent — that's exam-ready!" : pct >= 50 ? icon("checkCircle")+" Decent — a bit more review will lock it in." : icon("refresh")+" Rough round — revisit the notes & flashcards, then retry.";

  if(quizSession.mode === "lecture"){
    const st = lecState(quizSession.lectureNum);
    st.quizAttempts++;
    const improved = pct > st.quizBest;
    if(improved) st.quizBest = pct;
    saveState();
    if(pct === 100) awardBadge("perfect_quiz");
    if(improved && pct >= 80) addXP(40, "lecture quiz mastered");
    if(pct >= 80) setTimeout(()=>confettiBurst(80), 200);

    return `<div class="result-card">
      <div class="result-score">${pct}%</div>
      <div class="result-msg">${msg}</div>
      <div style="font-family:var(--font-display); color:var(--text-dim); margin-bottom:20px;">${quizSession.score} / ${total} correct · best score: ${st.quizBest}%</div>
      <div style="display:flex; gap:12px; justify-content:center; flex-wrap:wrap;">
        <button class="btn primary" data-action="retry-quiz" data-arg="${quizSession.lectureNum}">Retry quiz</button>
        <button class="btn ghost" data-action="go-lecture-tab" data-arg="${quizSession.lectureNum}|flashcards">Review flashcards</button>
        <button class="btn ghost" data-action="go-dashboard">Dashboard</button>
      </div>
    </div>`;
  } else {
    STATE.examHistory.push({date: todayStr(), score: quizSession.score, total, pct});
    saveState();
    awardBadge("exam_ready");
    addXP(30 + quizSession.score*2, "exam mode completed");
    if(pct>=80) setTimeout(()=>confettiBurst(100), 200);
    const rows = Object.keys(quizSession.breakdown).sort((a,b)=>a-b).map(l=>{
      const b = quizSession.breakdown[l];
      const lp = Math.round((b.correct/b.total)*100);
      return `<div class="rb-row"><span>Lecture ${l}: ${esc(byLecture(l)?.title || "")}</span><span style="color:${lp>=70?'var(--accent)':'var(--danger)'}">${b.correct}/${b.total}</span></div>`;
    }).join("");
    return `<div class="result-card">
      <div class="result-score">${pct}%</div>
      <div class="result-msg">${msg}</div>
      <div style="font-family:var(--font-display); color:var(--text-dim); margin-bottom:10px;">${quizSession.score} / ${total} correct</div>
      <div class="result-breakdown"><b style="font-family:var(--font-display); font-size:.8rem; color:var(--text-dim);">WEAK-SPOT BREAKDOWN</b>${rows}</div>
      <div style="display:flex; gap:12px; justify-content:center; flex-wrap:wrap;">
        <button class="btn primary" data-action="go-exam">Retry exam mode</button>
        <button class="btn ghost" data-action="go-dashboard">Dashboard</button>
      </div>
    </div>`;
  }
}

/* ---------------------------------------------------------------
   11. EXAM MODE
   --------------------------------------------------------------- */
function viewExam(){
  if(!quizSession || quizSession.mode !== "exam" || quizSession.index >= quizSession.questions.length){
    const pool = [];
    LECTURES.forEach(lec=> pool.push(...buildQuizQuestions(lec)));
    const picked = sample(pool, Math.min(20, pool.length));
    startQuiz(picked, "exam", null);
  }
  return `
  <div class="crumbs"><a data-action="go-dashboard">${icon("home")} Dashboard</a> <span>/</span> <span>Exam Mode</span></div>
  <div class="exam-header">
    <h1 style="margin:0;">${icon("target")} Mock Exam</h1>
    <span class="exam-timer" id="exam-timer">${icon("clock")} 00:00</span>
  </div>
  <div id="exam-root"></div>
  `;
}

let examTimerInterval = null;
function startExamTimer(){
  clearInterval(examTimerInterval);
  const start = Date.now();
  examTimerInterval = setInterval(()=>{
    const el = document.getElementById("exam-timer");
    if(!el){ clearInterval(examTimerInterval); return; }
    const secs = Math.floor((Date.now()-start)/1000);
    const m = String(Math.floor(secs/60)).padStart(2,"0");
    const s = String(secs%60).padStart(2,"0");
    el.innerHTML = `${icon("clock")} ${m}:${s}`;
  }, 1000);
}

/* ---------------------------------------------------------------
   12. SURPRISE ME
   --------------------------------------------------------------- */
function surpriseMe(){
  const roll = Math.random();
  const lec = LECTURES[Math.floor(Math.random()*LECTURES.length)];
  let title, content, iconName;
  if(roll < 0.4 && lec.flashcards.length){
    const c = lec.flashcards[Math.floor(Math.random()*lec.flashcards.length)];
    title = `Random flashcard — Lecture ${lec.lectureNumber}`;
    iconName = "layers";
    content = `<div style="font-weight:700; margin-bottom:10px;">${esc(c.front)}</div><div style="color:var(--text-dim);">${esc(c.back)}</div>`;
  } else if(roll < 0.75 && lec.importantFacts && lec.importantFacts.length){
    const f = lec.importantFacts[Math.floor(Math.random()*lec.importantFacts.length)];
    title = `Random fact — Lecture ${lec.lectureNumber}`;
    iconName = "pin";
    content = `<div>${esc(f)}</div>`;
  } else {
    const t = lec.keyTerms[Math.floor(Math.random()*lec.keyTerms.length)];
    title = `Random term — Lecture ${lec.lectureNumber}`;
    iconName = "tag";
    content = `<div style="font-weight:700; margin-bottom:6px;">${esc(t.term)}</div><div style="color:var(--text-dim);">${esc(t.simple)}</div>`;
  }
  showModal(title, content, [
    {label:"Another!", action:"surprise-me"},
    {label:`Go to Lecture ${lec.lectureNumber}`, action:"go-lecture", arg:lec.lectureNumber},
  ], iconName);
}

/* ---------------------------------------------------------------
   13. MODAL
   --------------------------------------------------------------- */
function showModal(title, bodyHtml, buttons, iconName){
  closeModal();
  const wrap = document.createElement("div");
  wrap.id = "modal-backdrop";
  wrap.style.cssText = "position:fixed; inset:0; background:rgba(0,0,0,.6); z-index:400; display:flex; align-items:center; justify-content:center; padding:20px; animation: viewIn .2s ease;";
  wrap.innerHTML = `<div class="quiz-card" style="max-width:440px; width:100%;">
    <div class="quiz-qtype">${iconName ? icon(iconName)+" " : ""}${esc(title)}</div>
    <div style="font-size:1.05rem; margin:10px 0 22px;">${bodyHtml}</div>
    <div style="display:flex; gap:10px; flex-wrap:wrap;">
      ${buttons.map(b=>`<button class="btn ${b.primary===false?'ghost':'primary'}" data-action="${b.action}" ${b.arg!==undefined?`data-arg="${b.arg}"`:""}>${esc(b.label)}</button>`).join("")}
      <button class="btn ghost" data-action="close-modal">Close</button>
    </div>
  </div>`;
  wrap.addEventListener("click", (e)=>{ if(e.target === wrap) closeModal(); });
  document.body.appendChild(wrap);
}
function closeModal(){ const m = document.getElementById("modal-backdrop"); if(m) m.remove(); }

/* ---------------------------------------------------------------
   14. SEARCH
   --------------------------------------------------------------- */
let searchIndex = [];
function buildSearchIndex(){
  searchIndex = [];
  LECTURES.forEach(lec=>{
    lec.keyTerms.forEach(t=> searchIndex.push({lecture:lec.lectureNumber, type:"term", label:t.term, text:t.definition, go:`#/lecture/${lec.lectureNumber}/glossary`}));
    lec.sections.forEach(s=> searchIndex.push({lecture:lec.lectureNumber, type:"section", label:s.heading, text:s.bullets.join(" "), go:`#/lecture/${lec.lectureNumber}`}));
  });
}
function doSearch(query){
  const resultsEl = document.getElementById("search-results");
  const q = query.trim().toLowerCase();
  if(q.length < 2){ resultsEl.classList.remove("open"); resultsEl.innerHTML=""; return; }
  const matches = searchIndex.filter(i => i.label.toLowerCase().includes(q) || i.text.toLowerCase().includes(q)).slice(0, 18);
  if(!matches.length){ resultsEl.innerHTML = `<div class="sr-item">No matches for "${esc(query)}"</div>`; resultsEl.classList.add("open"); return; }
  resultsEl.innerHTML = matches.map(m=>`<div class="sr-item" data-action="search-goto" data-arg="${esc(m.go)}"><span class="sr-tag">L${m.lecture} · ${m.type === "term" ? "term" : "section"}</span>${esc(m.label)}</div>`).join("");
  resultsEl.classList.add("open");
}

/* ---------------------------------------------------------------
   15. THEME + SIMPLE MODE
   --------------------------------------------------------------- */
function applyTheme(){
  const theme = localStorage.getItem("mit211-theme") || "light";
  document.documentElement.dataset.theme = theme;
}
function toggleTheme(){
  const cur = document.documentElement.dataset.theme;
  const next = cur === "light" ? "dark" : "light";
  document.documentElement.dataset.theme = next;
  localStorage.setItem("mit211-theme", next);
  refreshHeader();
}
function toggleSimpleMode(){
  STATE.simpleMode = !STATE.simpleMode;
  saveState();
  refreshHeader();
  render();
}

/* ---------------------------------------------------------------
   16. VIEW NOT FOUND
   --------------------------------------------------------------- */
function viewNotFound(){
  return `<div class="empty-state"><div class="em-icon">${icon("compass")}</div>Nothing here. <button class="btn primary" data-action="go-dashboard" style="margin-top:14px;">Back to dashboard</button></div>`;
}

/* ---------------------------------------------------------------
   17. POST-RENDER HOOKS (mount stateful widgets, section collapse)
   --------------------------------------------------------------- */
function postRenderHooks(parts){
  const fcRoot = document.getElementById("fc-root");
  if(fcRoot) fcRoot.innerHTML = renderFlashcardArea();
  const reviewRoot = document.getElementById("review-root");
  if(reviewRoot) reviewRoot.innerHTML = renderFlashcardArea();
  const quizRoot = document.getElementById("quiz-root");
  if(quizRoot) quizRoot.innerHTML = renderQuizArea();
  const examRoot = document.getElementById("exam-root");
  if(examRoot){ examRoot.innerHTML = renderQuizArea(); startExamTimer(); }
  if(parts[0] === "lecture" && parts[1]) wireAudioPlayer(Number(parts[1]));
}

/* ---------------------------------------------------------------
   18. ACTION DISPATCH (event delegation)
   --------------------------------------------------------------- */
const Actions = {
  "go-dashboard": ()=> Router.go("#/dashboard"),
  "go-lecture": (ds)=> Router.go(`#/lecture/${ds.arg}`),
  "go-lecture-tab": (ds)=>{ const [num,tab] = ds.arg.split("|"); Router.go(`#/lecture/${num}/${tab}`); },
  "go-review": ()=>{ fcSession = null; Router.go("#/review"); },
  "go-exam": ()=>{ quizSession = null; closeModal(); Router.go("#/exam"); },
  "toggle-outcome": (ds)=>{
    const [num, idx] = ds.arg.split("|");
    const key = num+"-"+idx;
    const wasDone = !!STATE.outcomesDone[key];
    STATE.outcomesDone[key] = !wasDone;
    saveState();
    if(!wasDone) addXP(3, "learning outcome checked off");
    render();
  },
  "mark-complete": (ds)=>{
    const num = ds.arg;
    const st = lecState(num);
    if(st.complete) return;
    st.complete = true;
    saveState();
    addXP(60, `Lecture ${num} complete`);
    confettiBurst(90);
    render();
  },
  "toggle-simple": ()=> toggleSimpleMode(),
  "flip-card": ()=> flipCurrentCard(),
  "fc-answer": (ds)=> answerCurrentCard(ds.arg === "yes"),
  "restart-flashcards": ()=>{
    if(!fcSession) return;
    const deck = fcSession.deck.map(c=>({lectureNum:c.lectureNum, cardIdx:c.cardIdx, front:c.front, back:c.back}));
    startFlashcardSession(deck, fcSession.label, fcSession.kind);
    const mount = document.getElementById("fc-root") || document.getElementById("review-root");
    if(mount) mount.innerHTML = renderFlashcardArea();
  },
  "answer-option": (ds)=> submitAnswer(ds.arg),
  "submit-fillblank": ()=>{
    const input = document.getElementById("fillblank-input");
    if(input) submitAnswer(input.value);
  },
  "quiz-next": ()=> quizNext(),
  "retry-quiz": (ds)=>{
    const lec = byLecture(ds.arg);
    startQuiz(shuffle(buildQuizQuestions(lec)), "lecture", Number(ds.arg));
    rerenderQuizMount();
  },
  "surprise-me": ()=> surpriseMe(),
  "close-modal": ()=> closeModal(),
  "search-goto": (ds)=>{ closeSearch(); Router.go(ds.arg); },
};

function closeSearch(){
  const r = document.getElementById("search-results");
  if(r){ r.classList.remove("open"); r.innerHTML=""; }
  const input = document.getElementById("global-search");
  if(input) input.value = "";
}

/* ---------------------------------------------------------------
   19. BOOT
   --------------------------------------------------------------- */
function attachGlobalListeners(){
  document.addEventListener("click", (e)=>{
    const t = e.target.closest("[data-action]");
    if(t && Actions[t.dataset.action]){ Actions[t.dataset.action](t.dataset, e); }
    if(!e.target.closest(".searchbox")) closeSearch();
  });
  document.addEventListener("keydown", (e)=>{
    if(e.key === "Enter"){
      const fillInput = e.target.id === "fillblank-input";
      if(fillInput) submitAnswer(e.target.value);
    }
    if(e.key === "Escape") closeModal();
  });
  document.getElementById("global-search").addEventListener("input", (e)=> doSearch(e.target.value));
  document.getElementById("theme-toggle-btn").addEventListener("click", toggleTheme);
  document.getElementById("simple-toggle-btn").addEventListener("click", toggleSimpleMode);
  window.addEventListener("hashchange", render);

  const backToTop = document.getElementById("back-to-top");
  window.addEventListener("scroll", ()=>{
    backToTop.classList.toggle("show", window.scrollY > 500);
  });
  backToTop.addEventListener("click", ()=> window.scrollTo({top:0, behavior:"smooth"}));
}

function init(){
  loadState();
  buildSearchIndex();
  applyTheme();
  touchStreak();
  setupTooltip();
  attachGlobalListeners();
  refreshHeader();
  if(!location.hash){ location.hash = "#/dashboard"; } else { render(); }
}

document.addEventListener("DOMContentLoaded", init);

})();
