'use strict';

/* ============================================================
   DATA — Questions & Categories
============================================================ */
const CATEGORIES = [
  {
    id: 'js',
    title: 'JavaScript Asoslari',
    description: 'JS bo\'yicha bilimingizni sinab ko\'ring',
    icon: '⚡',
    cssClass: 'cat-js',
  },
  {
    id: 'css',
    title: 'HTML & CSS',
    description: 'Web dizayn va layout tuzish ko\'nikmalari',
    icon: '🎨',
    cssClass: 'cat-css',
  },
  {
    id: 'gen',
    title: 'Umumiy Bilim',
    description: 'Texnologiya va dasturlash tarixi',
    icon: '🌐',
    cssClass: 'cat-gen',
  },
];

const QUESTIONS = {
  js: [
    { id: 'js1', text: 'typeof null ning qiymati nima?', options: ['object', 'null', 'undefined', 'string'], correct: 'object' },
    { id: 'js2', text: 'Massiv oxiriga element qo\'shuvchi metod qaysi?', options: ['push()', 'pop()', 'shift()', 'unshift()'], correct: 'push()' },
    { id: 'js3', text: '=== operatori nimani tekshiradi?', options: ['Qiymat va turni', 'Faqat qiymatni', 'Faqat turni', 'Havolani'], correct: 'Qiymat va turni' },
    { id: 'js4', text: 'Closure nima?', options: ['Tashqi scope\'ga kiruvchi funksiya', 'Tsikl', 'Ob\'ekt', 'Klass'], correct: 'Tashqi scope\'ga kiruvchi funksiya' },
    { id: 'js5', text: '[1,2,3].map(x => x*2) ning natijasi nima?', options: ['[2,4,6]', '[1,2,3]', '[3,4,5]', 'undefined'], correct: '[2,4,6]' },
    { id: 'js6', text: 'Quyidagilardan qaysi biri JavaScript ma\'lumot turi EMAS?', options: ['Float', 'String', 'Boolean', 'Symbol'], correct: 'Float' },
    { id: 'js7', text: 'Promise nima uchun ishlatiladi?', options: ['Asinxron operatsiyalar', 'Tsikllar', 'Klasslar', 'Stilizatsiya'], correct: 'Asinxron operatsiyalar' },
    { id: 'js8', text: 'Arrow function yozilishi qaysi?', options: ['() => {}', 'function() {}', 'def () {}', '=> () {}'], correct: '() => {}' },
    { id: 'js9', text: 'JSON.stringify() nima qiladi?', options: ['Ob\'ektni satrga aylantiradi', 'JSON tahlil qiladi', 'Massiv yaratadi', 'Ob\'ektni o\'chiradi'], correct: 'Ob\'ektni satrga aylantiradi' },
    { id: 'js10', text: 'DOM nima?', options: ['Document Object Model', 'Data Object Model', 'Document Order Map', 'Digital Object Method'], correct: 'Document Object Model' },
  ],
  css: [
    {
      id: 'css1', text: 'HTML so\'zi nima degan ma\'noni anglatadi?',
      options: ['HyperText Markup Language', 'High Text Markup Language', 'HyperText Making Language', 'HyperText Modern Language'], correct: 'HyperText Markup Language'
    },
    { id: 'css2', text: 'Eng katta sarlavha tegi qaysi?', options: ['<h1>', '<h6>', '<header>', '<heading>'], correct: '<h1>' },
    { id: 'css3', text: 'CSS box model nimalardan iborat?', options: ['Margin, Border, Padding, Content', 'Width, Height, Color', 'Flex, Grid, Block', 'Selektor, Xususiyat, Qiymat'], correct: 'Margin, Border, Padding, Content' },
    { id: 'css4', text: 'Flexbox nima uchun ishlatiladi?', options: ['Layout hizalash', 'Animatsiyalar', 'Ranglar', 'Tipografiya'], correct: 'Layout hizalash' },
    { id: 'css5', text: 'Qaysi HTML5 tegi semantik hisoblanadi?', options: ['<article>', '<div>', '<span>', '<b>'], correct: '<article>' },
    { id: 'css6', text: 'Class uchun CSS selektor qaysi?', options: ['.className', '#className', '*className', '~className'], correct: '.className' },
    { id: 'css7', text: 'Responsive dizayn nima?', options: ['Ekran o\'lchamiga moslashadi', 'Tez yuklanish', 'Dark mode', 'SEO optimizatsiya'], correct: 'Ekran o\'lchamiga moslashadi' },
    { id: 'css8', text: 'Media query qanday yoziladi?', options: ['@media (max-width: 768px)', '@screen mobile', '@breakpoint sm', '@responsive'], correct: '@media (max-width: 768px)' },
    { id: 'css9', text: 'z-index nima qiladi?', options: ['Qatlamlanish tartibini boshqaradi', 'Zoom boshqaradi', 'O\'lchamni boshqaradi', 'Pozitsiyani boshqaradi'], correct: 'Qatlamlanish tartibini boshqaradi' },
    { id: 'css10', text: 'CSS Grid vs Flexbox: Grid qanday?', options: ['Ikki o\'lchovli', 'Bir o\'lchovli', 'Uch o\'lchovli', 'O\'lchovsiz'], correct: 'Ikki o\'lchovli' },
  ],
  gen: [
    { id: 'gen1', text: 'World Wide Web qaysi yilda ixtiro qilingan?', options: ['1989', '1995', '1980', '2000'], correct: '1989' },
    { id: 'gen2', text: 'Linuxni kim yaratgan?', options: ['Linus Torvalds', 'Bill Gates', 'Steve Jobs', 'Mark Zuckerberg'], correct: 'Linus Torvalds' },
    { id: 'gen3', text: 'API nima degan ma\'noni anglatadi?', options: ['Application Programming Interface', 'Advanced Program Interface', 'App Protocol Integration', 'Automated Program Interface'], correct: 'Application Programming Interface' },
    { id: 'gen4', text: 'Quyidagilardan qaysi biri dasturlash tili EMAS?', options: ['Photoshop', 'Python', 'Ruby', 'Swift'], correct: 'Photoshop' },
    { id: 'gen5', text: 'Open source nima?', options: ['Manba kodi bepul ko\'rish va o\'zgartirish mumkin', 'Bepul yuklab olish', 'Mualliflik huquqi yo\'q', 'Bulutli dastur'], correct: 'Manba kodi bepul ko\'rish va o\'zgartirish mumkin' },
    { id: 'gen6', text: 'RAM nima degan ma\'noni anglatadi?', options: ['Random Access Memory', 'Read Access Memory', 'Rapid Access Module', 'Remote Access Memory'], correct: 'Random Access Memory' },
    { id: 'gen7', text: 'Ma\'lumotlar bazasi nima?', options: ['Ma\'lumotlarning tashkil etilgan to\'plami', 'Dastur turi', 'Internet protokoli', 'Apparat qurilmasi'], correct: 'Ma\'lumotlarning tashkil etilgan to\'plami' },
    { id: 'gen8', text: 'Git nima?', options: ['Versiyani boshqarish tizimi', 'Dasturlash tili', 'Ma\'lumotlar bazasi', 'Web server'], correct: 'Versiyani boshqarish tizimi' },
    { id: 'gen9', text: 'URL nima degan ma\'noni anglatadi?', options: ['Uniform Resource Locator', 'Universal Resource Link', 'Unified Resource Location', 'Unique Route Locator'], correct: 'Uniform Resource Locator' },
    { id: 'gen10', text: 'Algoritm nima?', options: ['Muammoni hal qilish bo\'yicha bosqichma-bosqich yo\'riqnoma', 'Kompyuter turi', 'Dasturlash tili', 'Ma\'lumotlar bazasi so\'rovi'], correct: 'Muammoni hal qilish bo\'yicha bosqichma-bosqich yo\'riqnoma' },
  ],
};

const OPTION_LABELS = ['A', 'B', 'C', 'D'];
const TIME_PER_QUESTION = 30;
const CIRCUMFERENCE_TIMER = 2 * Math.PI * 20;   // r=20
const CIRCUMFERENCE_CIRCLE = 2 * Math.PI * 60;   // r=60

let state = {
  currentCategory: null,
  questions: [],
  currentIndex: 0,
  score: 0,
  isChecking: false,
  timeLeft: TIME_PER_QUESTION,
  totalTime: 0,
  timerInterval: null,
  totalTimerInterval: null,
  lastAnswerCorrect: false,
};

function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function formatTime(secs) {
  const m = Math.floor(secs / 60);
  const s = secs % 60;
  return `${m}:${String(s).padStart(2, '0')}`;
}

function saveLastResult(result) {
  localStorage.setItem('qm_last_result', JSON.stringify(result));
}
function loadLastResult() {
  try { return JSON.parse(localStorage.getItem('qm_last_result')); }
  catch { return null; }
}

function getTheme() {
  return localStorage.getItem('qm_theme') || 'light';
}
function applyTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  localStorage.setItem('qm_theme', theme);
  const icon = theme === 'dark' ? '☀️' : '🌙';
  document.querySelectorAll('.theme-toggle').forEach(btn => btn.textContent = icon);
}
function toggleTheme() {
  applyTheme(getTheme() === 'dark' ? 'light' : 'dark');
}

function showPage(id) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  const page = document.getElementById(id);
  if (page) page.classList.add('active');
}

function renderHome() {
  const last = loadLastResult();
  const banner = document.getElementById('last-result-banner');
  if (last) {
    document.getElementById('last-result-category').textContent = last.categoryName;
    document.getElementById('last-result-score-text').textContent = `🎯 ${last.score} / ${last.totalQuestions} to'g'ri`;
    document.getElementById('last-result-time-text').textContent = `⏱️ ${formatTime(last.totalTime)}`;
    document.getElementById('last-result-percent').textContent = last.percentage + '%';
    banner.classList.remove('hidden');
  } else {
    banner.classList.add('hidden');
  }

  const grid = document.getElementById('categories-grid');
  grid.innerHTML = CATEGORIES.map(cat => `
    <div class="category-card ${cat.cssClass}" data-cat="${cat.id}" tabindex="0" role="button" aria-label="${cat.title} kategoriyasini boshlash">
      <div class="category-icon">${cat.icon}</div>
      <div class="category-title">${cat.title}</div>
      <div class="category-desc">${cat.description}</div>
      <div class="category-footer">
        <span class="category-count">10 Savol</span>
        <button class="play-btn" aria-hidden="true">▶</button>
      </div>
    </div>
  `).join('');

  grid.querySelectorAll('.category-card').forEach(card => {
    const handler = () => startQuiz(card.dataset.cat);
    card.addEventListener('click', handler);
    card.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') handler(); });
  });

  showPage('page-home');
}

function startQuiz(categoryId) {
  const cat = CATEGORIES.find(c => c.id === categoryId);
  if (!cat) return;

  clearTimers();
  const rawQs = QUESTIONS[categoryId];
  state = {
    currentCategory: cat,
    questions: shuffle(rawQs).map(q => ({ ...q, options: shuffle(q.options) })),
    currentIndex: 0,
    score: 0,
    isChecking: false,
    timeLeft: TIME_PER_QUESTION,
    totalTime: 0,
    timerInterval: null,
    totalTimerInterval: null,
    lastAnswerCorrect: false,
  };

  document.getElementById('quiz-category-name').textContent = cat.title;
  showPage('page-quiz');
  renderQuestion();
  startTimers();
}

function renderQuestion() {
  const q = state.questions[state.currentIndex];
  const total = state.questions.length;

  document.getElementById('progress-label').textContent = `Savol ${state.currentIndex + 1} / ${total}`;
  document.getElementById('progress-bar-fill').style.width = `${((state.currentIndex + 1) / total) * 100}%`;
  document.getElementById('current-score').textContent = state.score;
  document.getElementById('question-text').textContent = q.text;
  const list = document.getElementById('options-list');
  list.innerHTML = q.options.map((opt, i) => `
    <button class="option-btn" data-option="${escapeHtml(opt)}">
      <span class="option-label">${OPTION_LABELS[i]}</span>
      <span class="option-text">${escapeHtml(opt)}</span>
      <span class="option-result-icon"></span>
    </button>
  `).join('');

  list.querySelectorAll('.option-btn').forEach(btn => {
    btn.addEventListener('click', () => selectOption(btn.dataset.option));
  });

  document.getElementById('timeout-warning').classList.add('hidden');

  updateTimerUI(TIME_PER_QUESTION);

  const card = document.getElementById('question-card');
  card.style.animation = 'none';
  requestAnimationFrame(() => { card.style.animation = ''; });
}

function escapeHtml(str) {
  return str.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function selectOption(selected) {
  if (state.isChecking) return;
  state.isChecking = true;
  clearInterval(state.timerInterval);

  const q = state.questions[state.currentIndex];
  const isCorrect = selected === q.correct;
  if (isCorrect) state.score++;
  state.lastAnswerCorrect = isCorrect;

  document.querySelectorAll('.option-btn').forEach(btn => {
    const opt = btn.dataset.option;
    btn.disabled = true;
    if (opt === q.correct) {
      btn.classList.add('correct');
      btn.querySelector('.option-result-icon').textContent = '✅';
    } else if (opt === selected && !isCorrect) {
      btn.classList.add('wrong');
      btn.querySelector('.option-result-icon').textContent = '❌';
    } else {
      btn.classList.add('dimmed');
    }
  });

  setTimeout(() => advance(), 1500);
}

function handleTimeout() {
  if (state.isChecking) return;
  state.isChecking = true;
  clearInterval(state.timerInterval);
  state.lastAnswerCorrect = false;

  const q = state.questions[state.currentIndex];
  document.querySelectorAll('.option-btn').forEach(btn => {
    btn.disabled = true;
    if (btn.dataset.option === q.correct) {
      btn.classList.add('correct');
      btn.querySelector('.option-result-icon').textContent = '✅';
    } else {
      btn.classList.add('dimmed');
    }
  });

  document.getElementById('timeout-warning').classList.remove('hidden');
  setTimeout(() => advance(), 2000);
}

function advance() {
  if (state.currentIndex < state.questions.length - 1) {
    state.currentIndex++;
    state.isChecking = false;
    state.timeLeft = TIME_PER_QUESTION;
    renderQuestion();
    startQuestionTimer();
  } else {
    finishQuiz();
  }
}

function startTimers() {
  startQuestionTimer();
  state.totalTimerInterval = setInterval(() => { state.totalTime++; }, 1000);
}

function startQuestionTimer() {
  state.timeLeft = TIME_PER_QUESTION;
  clearInterval(state.timerInterval);
  state.timerInterval = setInterval(() => {
    state.timeLeft--;
    updateTimerUI(state.timeLeft);
    if (state.timeLeft <= 0) {
      clearInterval(state.timerInterval);
      handleTimeout();
    }
  }, 1000);
}

function clearTimers() {
  clearInterval(state.timerInterval);
  clearInterval(state.totalTimerInterval);
}

function updateTimerUI(t) {
  const ring = document.getElementById('timer-ring');
  const text = document.getElementById('timer-text');
  if (!ring || !text) return;

  const offset = CIRCUMFERENCE_TIMER - (t / TIME_PER_QUESTION) * CIRCUMFERENCE_TIMER;
  ring.style.strokeDashoffset = offset;
  text.textContent = t;

  ring.className = 'timer-ring' + (t <= 5 ? ' danger' : t <= 10 ? ' warn' : '');
  text.className = 'timer-text' + (t <= 5 ? ' danger' : t <= 10 ? ' warn' : '');
}

function finishQuiz() {
  clearTimers();

  const total = state.questions.length;
  const pct = Math.round((state.score / total) * 100);

  const result = {
    categoryId: state.currentCategory.id,
    categoryName: state.currentCategory.title,
    score: state.score,
    totalQuestions: total,
    totalTime: state.totalTime,
    percentage: pct,
    date: new Date().toISOString(),
  };

  saveLastResult(result);
  renderResult(result);
  showPage('page-result');
}

function renderResult(r) {
  let icon, msg, msgColor;
  if (r.percentage >= 90) { icon = '🏆'; msg = 'Ajoyib! Siz expert dasturchisingiz!'; msgColor = '#f59e0b'; }
  else if (r.percentage >= 70) { icon = '⭐'; msg = 'Zo\'r! Bilimingiz yaxshi!'; msgColor = '#7c3aed'; }
  else if (r.percentage >= 50) { icon = '👍'; msg = 'Yaxshi! Davom eting!'; msgColor = '#0891b2'; }
  else { icon = '💪'; msg = 'Ko\'proq mashq qiling!'; msgColor = '#64748b'; }

  document.getElementById('result-icon').textContent = icon;
  document.getElementById('result-title').textContent = `Natija: ${r.categoryName}`;
  const msgEl = document.getElementById('result-message');
  msgEl.textContent = msg;
  msgEl.style.color = msgColor;

  document.getElementById('score-percent').textContent = r.percentage + '%';
  document.getElementById('stat-correct').textContent = r.score;
  document.getElementById('stat-wrong').textContent = r.totalQuestions - r.score;
  document.getElementById('stat-total').textContent = r.totalQuestions;
  document.getElementById('stat-time').textContent = formatTime(r.totalTime);

  requestAnimationFrame(() => {
    setTimeout(() => {
      const fill = document.getElementById('score-circle-fill');
      const offset = CIRCUMFERENCE_CIRCLE - (r.percentage / 100) * CIRCUMFERENCE_CIRCLE;
      fill.style.strokeDashoffset = offset;
    }, 200);
  });

  if (r.percentage >= 70) launchConfetti();

  document.getElementById('btn-restart').onclick = () => startQuiz(r.categoryId);
  document.getElementById('btn-home').onclick = () => { showPage('page-home'); renderHome(); };

  const shareBtn = document.getElementById('btn-share');
  const shareLabel = document.getElementById('share-label');
  const shareIcon = document.getElementById('share-icon');
  shareBtn.onclick = () => {
    const text = `Men QuizMaster platformasida "${r.categoryName}" bo'yicha ${r.score}/${r.totalQuestions} (${r.percentage}%) ball to'pladim! 🏆`;
    navigator.clipboard.writeText(text).then(() => {
      shareIcon.textContent = '✅';
      shareLabel.textContent = 'Nusxa olindi!';
      setTimeout(() => { shareIcon.textContent = '📤'; shareLabel.textContent = 'Natijani ulashish'; }, 2500);
    }).catch(() => {
      alert(`Natijangiz:\n${text}`);
    });
  };
}

function launchConfetti() {
  let canvas = document.getElementById('confetti-canvas');
  if (!canvas) {
    canvas = document.createElement('canvas');
    canvas.id = 'confetti-canvas';
    document.body.appendChild(canvas);
  }
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  const ctx = canvas.getContext('2d');
  const COLORS = ['#7c3aed', '#ec4899', '#0891b2', '#f59e0b', '#16a34a', '#ef4444'];

  const particles = Array.from({ length: 120 }, () => ({
    x: Math.random() * canvas.width,
    y: Math.random() * -canvas.height,
    r: Math.random() * 6 + 4,
    d: Math.random() * 4 + 2,
    color: COLORS[Math.floor(Math.random() * COLORS.length)],
    tilt: Math.random() * 10 - 5,
    tiltAngle: 0,
    tiltAngleIncrement: Math.random() * 0.07 + 0.05,
  }));

  let frame;
  let elapsed = 0;
  const MAX_FRAMES = 180;

  function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach(p => {
      p.tiltAngle += p.tiltAngleIncrement;
      p.y += p.d;
      p.tilt = Math.sin(p.tiltAngle) * 12;
      ctx.beginPath();
      ctx.lineWidth = p.r;
      ctx.strokeStyle = p.color;
      ctx.moveTo(p.x + p.tilt + p.r / 3, p.y);
      ctx.lineTo(p.x + p.tilt, p.y + p.tilt + p.r / 5);
      ctx.stroke();
      if (p.y > canvas.height) { p.y = -10; p.x = Math.random() * canvas.width; }
    });
    elapsed++;
    if (elapsed < MAX_FRAMES) { frame = requestAnimationFrame(draw); }
    else { ctx.clearRect(0, 0, canvas.width, canvas.height); }
  }

  cancelAnimationFrame(frame);
  draw();
}

function injectSvgDefs() {
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svg.setAttribute('width', '0');
  svg.setAttribute('height', '0');
  svg.style.position = 'absolute';
  svg.innerHTML = `
    <defs>
      <linearGradient id="score-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%"   stop-color="#7c3aed" />
        <stop offset="100%" stop-color="#0891b2" />
      </linearGradient>
    </defs>`;
  document.body.prepend(svg);
}

function init() {
  injectSvgDefs();
  applyTheme(getTheme());

  document.querySelectorAll('.theme-toggle').forEach(btn => {
    btn.addEventListener('click', toggleTheme);
  });

  document.getElementById('btn-exit-quiz').addEventListener('click', () => {
    clearTimers();
    renderHome();
    showPage('page-home');
  });
  renderHome();
}

document.addEventListener('DOMContentLoaded', init);
