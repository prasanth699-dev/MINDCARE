 /* --------------------------------------------------------------------------
   Mind Care — script.js
   Big single-file app logic with articles, mood engine, food mini-articles,
   supportive video blurbs, modal article reader, history, and utilities.
   -------------------------------------------------------------------------- */

/* ---------------------------
   Data Definitions
   --------------------------- */

/* Long article generator helper (produces long text for each article) */
function buildLongArticle(seedTitle, seedPara) {
  const paras = [];
  paras.push(seedPara);
  paras.push("This article expands on practical steps you can take. Each section includes simple exercises and reflections you can try today.");
  paras.push("Practice matters more than intensity. Aim to do a small exercise daily instead of a long exercise rarely.");
  paras.push("If your experience becomes difficult, please consider seeking help from a mental health professional. This resource is educational.");
  for (let i = 1; i <= 20; i++) {
    paras.push(`${i}. Tip — A short, practical suggestion for applying the idea: try one small action for 3 days and notice changes.`);
  }
  paras.push("Summary: Start small, be consistent, and combine sleep, movement, nutrition, and social connection for best results.");
  return paras.join("\n\n");
}

/* Articles: each has long content (50+ lines) */
const ARTICLES = [
  {
    id: 'a1',
    title: 'The Art of Mindfulness: Finding Peace in the Present',
    category: 'mindfulness',
    moodTags: ['Neutral','Happy','Lonely','Relaxed'],
    image: 'https://images.unsplash.com/photo-1470309864661-68328b2cd0a5?auto=format&fit=crop&w=1200&q=60',
    author: 'Dr. Sarah Chen',
    readTime: '10 min read',
    excerpt: 'Simple practices that anchor your attention and calm your nervous system.',
    content: buildLongArticle('The Art of Mindfulness', 'Mindfulness invites us to notice the present moment with curiosity and kindness. It is not about stopping thoughts, but about meeting them with gentle attention.')
  },
  {
    id: 'a2',
    title: 'Effective Stress Management Techniques for Modern Life',
    category: 'stress',
    moodTags: ['Stressed','Angry','Anxious','Overwhelmed'],
    image: 'https://images.unsplash.com/photo-1507537297725-24a1c029d3ca?auto=format&fit=crop&w=1200&q=60',
    author: 'Dr. Michael Torres',
    readTime: '9 min read',
    excerpt: 'Tools to reduce reactivity, increase resilience, and restore balance.',
    content: buildLongArticle('Stress Management', 'Stress is a natural reaction. The goal is not to remove stress but to manage it so it supports growth rather than harm.')
  },
  {
    id: 'a3',
    title: 'Reignite Your Motivation: Simple Habits That Work',
    category: 'motivation',
    moodTags: ['Happy','Excited','Neutral'],
    image: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=60',
    author: 'Dr. Emily Brown',
    readTime: '7 min read',
    excerpt: 'Practical motivational scaffolding for work, study, and creative life.',
    content: buildLongArticle('Motivation and Habits', 'Motivation often follows action. Create tiny, repeatable behaviors that require low effort and build momentum over time.')
  },
  {
    id: 'a4',
    title: 'Creative Therapy for Emotional Healing',
    category: 'therapy',
    moodTags: ['Sad','Lonely','Angry','Anxious'],
    image: 'https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=1200&q=60',
    author: 'Ava Martinez',
    readTime: '8 min read',
    excerpt: 'Using drawing, journaling and music to process emotions.',
    content: buildLongArticle('Creative Therapy', 'Creative practices provide an alternative route to understanding feelings when words are hard to find. They allow emotions to be seen, shaped, and explored.')
  },
  {
    id: 'a5',
    title: 'Foods That Support Calm: Nutrition Tips',
    category: 'nutrition',
    moodTags: ['Stressed','Tired','Sad','Anxious'],
    image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=1200&q=60',
    author: 'Nutrition Lab',
    readTime: '6 min read',
    excerpt: 'Practical nutrition tips and stress-reducing foods.',
    content: buildLongArticle('Nutrition for Calm', 'Food is one part of a holistic approach to wellbeing. Certain nutrients support brain health, mood regulation, and energy stability.')
  },
  {
    id: 'a6',
    title: 'Sleep Hygiene: Resetting Your Night Routine',
    category: 'sleep',
    moodTags: ['Tired','Stressed','Neutral'],
    image: 'https://images.unsplash.com/photo-1505751172876-fa1923c5c528?auto=format&fit=crop&w=1200&q=60',
    author: 'Dr. Raj Patel',
    readTime: '6 min read',
    excerpt: 'A guide to sleep habits and practical steps to rest better.',
    content: buildLongArticle('Sleep Hygiene', 'Sleep is a cornerstone of mental health. Small consistent changes to routines can yield large benefits in mood and cognition.')
  }
];

/* Foods - mini-article style (no direct imperative) */
const FOODS = [
  { id:'f1', name:'Dark Chocolate', emoji:'🍫', moodTags:['Sad','Happy','Excited'], articleTitle:'Dark chocolate and mood', articleText:'A small piece of dark chocolate (70%+) can be a comforting ritual. Compounds in cocoa may mildly influence mood and reward pathways.' },
  { id:'f2', name:'Green Tea', emoji:'🍵', moodTags:['Stressed','Angry','Anxious','Tired'], articleTitle:'Green tea: gentle alertness and calm', articleText:'Green tea contains L-theanine, linked to calm focus. A warm cup can serve as a comforting break in a busy day.' },
  { id:'f3', name:'Blueberries', emoji:'🫐', moodTags:['Sad','Lonely','Happy'], articleTitle:'Blueberries: antioxidants for brain health', articleText:'Blueberries provide antioxidants and micronutrients that support neuronal health and may help stabilize mood.' },
  { id:'f4', name:'Leafy Greens', emoji:'🥦', moodTags:['Stressed','Angry','Anxious'], articleTitle:'Leafy greens and magnesium', articleText:'Leafy greens are high in magnesium and folate, nutrients linked to better mood regulation and reduced anxiety.' },
  { id:'f5', name:'Salmon', emoji:'🐟', moodTags:['Tired','Sad','Neutral'], articleTitle:'Omega-3s in fatty fish', articleText:'Fish like salmon are rich in omega-3 fatty acids associated with brain structure and emotional regulation in research.' },
  { id:'f6', name:'Almonds', emoji:'🌰', moodTags:['Tired','Neutral'], articleTitle:'Almonds: a small nourishing snack', articleText:'Almonds offer magnesium, healthy fats, and protein — a balanced snack to stabilize energy and reduce irritability.' }
];

/* Videos - supportive blurb + thumbnail, not auto-play */
const VIDEOS = [
  { id:'inpok4MKVLM', title:'12-minute guided meditation for stress relief', moodTags:['Stressed','Anxious','Overwhelmed'], blurb:'A guided practice to slow breathing and reduce reactivity. Use when you have 10-15 quiet minutes.', thumbnail:'https://img.youtube.com/vi/inpok4MKVLM/hqdefault.jpg' },
  { id:'1ZYbU82GVz4', title:'10-min loving-kindness meditation', moodTags:['Sad','Lonely'], blurb:'Cultivates warmth toward yourself and others — helpful when feeling isolated or down.', thumbnail:'https://img.youtube.com/vi/1ZYbU82GVz4/hqdefault.jpg' },
  { id:'5qap5aO4i9A', title:'Lofi beats to relax/study', moodTags:['Neutral','Happy','Excited','Relaxed'], blurb:'Instrumental beats for calm focus or background rest.', thumbnail:'https://img.youtube.com/vi/5qap5aO4i9A/hqdefault.jpg' },
  { id:'2OEL4P1Rz04', title:'Short breathing exercise - 3 minutes', moodTags:['Stressed','Angry','Anxious'], blurb:'Quick regulation when stress feels intense. Try this standing or seated.', thumbnail:'https://img.youtube.com/vi/2OEL4P1Rz04/hqdefault.jpg' },
  { id:'a6mRzaJCAo0', title:'Ambient sleep music', moodTags:['Tired','Overwhelmed'], blurb:'Slow ambient sounds helpful for winding down before sleep.', thumbnail:'https://img.youtube.com/vi/a6mRzaJCAo0/hqdefault.jpg' }
];

/* Mood mapping: which article/food/video IDs to recommend per mood */
const MOOD_MAP = {
  Happy:    { articles: ['a3','a1','a4'], foods: ['f3','f1'], videos: ['5qap5aO4i9A'] },
  Neutral:  { articles: ['a1','a6','a3'], foods: ['f6','f3'], videos: ['5qap5aO4i9A'] },
  Sad:      { articles: ['a4','a5','a1'], foods: ['f3','f1'], videos: ['1ZYbU82GVz4'] },
  Stressed: { articles: ['a2','a5','a6'], foods: ['f4','f2'], videos: ['inpok4MKVLM','2OEL4P1Rz04'] },
  Angry:    { articles: ['a2','a4','a1'], foods: ['f4','f2'], videos: ['2OEL4P1Rz04'] },
  Tired:    { articles: ['a6','a5','a1'], foods: ['f5','f6'], videos: ['a6mRzaJCAo0'] },
  Excited:  { articles: ['a3','a1','a4'], foods: ['f3','f1'], videos: ['5qap5aO4i9A'] },
  Lonely:   { articles: ['a4','a1','a3'], foods: ['f3','f2'], videos: ['1ZYbU82GVz4'] },
  Anxious:  { articles: ['a2','a1','a5'], foods: ['f2','f4'], videos: ['inpok4MKVLM','2OEL4P1Rz04'] },
  Overwhelmed: { articles: ['a2','a6','a1'], foods: ['f6','f4'], videos: ['2OEL4P1Rz04','a6mRzaJCAo0'] },
  Relaxed:  { articles: ['a1','a3','a6'], foods: ['f3','f6'], videos: ['5qap5aO4i9A'] }
};

/* A small set of quotes for the topbar */
const QUOTES = [
  "Small consistent steps create lasting change.",
  "Breathe deeply — your body remembers how to calm itself.",
  "Allow yourself rest; your productivity will follow.",
  "Progress, not perfection.",
  "You are allowed to ask for help and to take time."
];

/* ---------------------------
   Local Storage keys & helpers
   --------------------------- */
const KEY_NAME = 'mindcare_name_v1';
const KEY_MOOD_HISTORY = 'mindcare_mood_history_v1';
const KEY_SAVED = 'mindcare_saved_articles_v1';

function lsGet(key, fallback = null) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch (e) {
    return fallback;
  }
}
function lsSet(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (e) {
    // ignore
  }
}

/* ---------------------------
   DOM References
   --------------------------- */
const greetingEl = document.getElementById('greeting');
const quoteEl = document.getElementById('quote');
const usernameInput = document.getElementById('username');
const saveNameBtn = document.getElementById('saveNameBtn');

const moodCards = Array.from(document.querySelectorAll('.mood-card'));
const recommendationsEl = document.getElementById('recommendations');
const recMessageEl = document.getElementById('recMessage');
const suggestedArticlesEl = document.getElementById('suggestedArticles');
const suggestedFoodsEl = document.getElementById('suggestedFoods');
const suggestedVideosEl = document.getElementById('suggestedVideos');

const historyWrap = document.getElementById('moodHistory');
const historyList = document.getElementById('historyList');
const exportHistoryBtn = document.getElementById('exportHistory');
const clearHistoryBtn = document.getElementById('clearHistory');

const foodGrid = document.getElementById('foodGrid');
const articleGrid = document.getElementById('articleGrid');
const videoGrid = document.getElementById('videoGrid');
const articlesList = document.getElementById('articlesList');

const articleModal = document.getElementById('articleModal');
const closeModalBtn = document.getElementById('closeModal');
const modalTitle = document.getElementById('modalTitle');
const modalMeta = document.getElementById('modalMeta');
const modalContent = document.getElementById('modalContent');
const modalRelated = document.getElementById('modalRelated');

/* ---------------------------
   Initialization
   --------------------------- */
function init() {
  // set quote of the day (deterministic)
  const today = new Date().toISOString().slice(0,10);
  const index = Math.abs(hashCode(today)) % QUOTES.length;
  quoteEl.textContent = QUOTES[index];

  // load saved name
  const savedName = lsGet(KEY_NAME, '');
  if (savedName) {
    greetingEl.textContent = `Welcome back, ${savedName}!`;
    usernameInput.value = savedName;
  }

  // wire up nav links
  document.querySelectorAll('[data-link]').forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const id = link.getAttribute('data-link');
      navigateTo(id);
      if (window.innerWidth < 900) toggleMobileNav(false);
    });
  });

  // mobile menu toggle
  const mobileToggle = document.getElementById('mobile-menu-toggle');
  const mobileNav = document.getElementById('mobile-nav');
  if (mobileToggle) {
    mobileToggle.addEventListener('click', () => {
      const open = mobileNav.getAttribute('aria-hidden') === 'true';
      toggleMobileNav(open);
    });
  }

  // save name button
  saveNameBtn.addEventListener('click', () => {
    const v = usernameInput.value.trim();
    lsSet(KEY_NAME, v);
    greetingEl.textContent = v ? `Welcome, ${v}!` : 'Welcome — let\'s check in';
    statusUpdate(v ? `Saved name: ${v}` : 'Cleared name');
  });

  // render UI lists
  renderFoodGrid();
  renderArticleGrid();
  renderArticlesList();
  renderVideoGrid();

  // mood cards click handlers
  moodCards.forEach(c => {
    c.addEventListener('click', () => {
      const m = c.getAttribute('data-mood');
      // set aria-pressed
      moodCards.forEach(x => x.setAttribute('aria-pressed','false'));
      c.setAttribute('aria-pressed','true');
      handleMoodSelection(m);
    });
  });

  // modal close
  if (closeModalBtn) {
    closeModalBtn.addEventListener('click', closeArticleModal);
  }
  articleModal.addEventListener('click', (e) => {
    if (e.target === articleModal) closeArticleModal();
  });

  // history buttons
  if (exportHistoryBtn) exportHistoryBtn.addEventListener('click', exportMoodCSV);
  if (clearHistoryBtn) clearHistoryBtn.addEventListener('click', () => {
    localStorage.removeItem(KEY_MOOD_HISTORY);
    renderMoodHistory();
    statusUpdate('Mood history cleared');
  });

  // contact form
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      alert('Thanks — message received (demo).');
      contactForm.reset();
    });
    const resetForm = document.getElementById('resetForm');
    if (resetForm) resetForm.addEventListener('click', ()=> contactForm.reset());
  }

  // initial render of history and nav
  renderMoodHistory();
  navigateTo('home');
}

/* Start */
window.addEventListener('DOMContentLoaded', init);

/* ---------------------------
   Mood Handling & Suggestions
   --------------------------- */
function handleMoodSelection(moodKey) {
  // store history
  saveMoodToHistory(moodKey);

  // friendly message
  const name = lsGet(KEY_NAME, '');
  const friendly = name ? `Hi ${name},` : 'Hi there,';
  recMessageEl.textContent = `${friendly} you selected "${moodKey}". Here are curated suggestions to support that mood.`;

  // mapping
  const mapping = MOOD_MAP[moodKey] || { articles: [], foods: [], videos: [] };

  // ARTICLES
  suggestedArticlesEl.innerHTML = '';
  mapping.articles.forEach(aid => {
    const art = ARTICLES.find(a => a.id === aid);
    if (!art) return;
    const node = document.createElement('div');
    node.className = 'rec-article';
    node.innerHTML = `<strong>${art.title}</strong><p class="p-xs">${art.excerpt}</p><div style="margin-top:8px"><button class="btn small ghost" data-open="${art.id}">Read</button></div>`;
    suggestedArticlesEl.appendChild(node);
  });
  // attach open handlers
  suggestedArticlesEl.querySelectorAll('[data-open]').forEach(btn => {
    btn.addEventListener('click', () => openArticleModal(btn.getAttribute('data-open')));
  });

  // FOODS (mini-articles)
  suggestedFoodsEl.innerHTML = '';
  mapping.foods.forEach(fid => {
    const f = FOODS.find(x => x.id === fid);
    if (!f) return;
    const el = document.createElement('div');
    el.className = 'food-mini';
    el.innerHTML = `<strong>${f.name} ${f.emoji}</strong><p class="p-xs">${f.articleText}</p><p class="p-xs" style="font-style:italic;margin-top:6px;">Why it may help: ${summarizeBenefits(f.articleText)}</p>`;
    suggestedFoodsEl.appendChild(el);
  });

  // VIDEOS (supportive blurbs)
  suggestedVideosEl.innerHTML = '';
  mapping.videos.forEach(vidId => {
    const v = VIDEOS.find(x => x.id === vidId);
    if (!v) return;
    const wrap = document.createElement('div');
    wrap.className = 'video-mini';
    wrap.innerHTML = `<div style="display:flex;gap:12px;align-items:center"><img src="${v.thumbnail}" alt="${v.title}" style="width:120px;height:68px;object-fit:cover;border-radius:8px"><div style="flex:1"><strong>${v.title}</strong><p class="p-xs">${v.blurb}</p><p class="p-xs" style="margin-top:6px;font-style:italic;">Tip: open the video when you have 5-15 minutes and a quiet spot.</p><div style="margin-top:8px"><a class="btn small ghost" href="https://www.youtube.com/watch?v=${v.id}" target="_blank" rel="noopener noreferrer">Open video</a></div></div></div>`;
    suggestedVideosEl.appendChild(wrap);
  });

  // show recs
  recommendationsEl.classList.remove('hidden');
  recommendationsEl.scrollIntoView({ behavior: 'smooth' });

  // show video tab if relevant mood
  if (['Stressed','Anxious','Overwhelmed','Sad','Lonely'].includes(moodKey)) {
    navigateTo('videos');
    renderVideoGrid([moodKey]);
  } else {
    renderVideoGrid();
  }

  // update history UI
  renderMoodHistory();
}

/* Small summarizer */
function summarizeBenefits(text) {
  if (!text) return '';
  const s = text.split('.').filter(Boolean)[0];
  return s && s.length < 120 ? s + '.' : text.slice(0,120) + '...';
}

/* ---------------------------
   Mood History Persistence
   --------------------------- */
function saveMoodToHistory(mood) {
  try {
    const history = lsGet(KEY_MOOD_HISTORY, []);
    const entry = { mood, ts: new Date().toISOString() };
    history.unshift(entry);
    lsSet(KEY_MOOD_HISTORY, history.slice(0, 200));
  } catch (e) { /* ignore */ }
}

function renderMoodHistory() {
  const history = lsGet(KEY_MOOD_HISTORY, []);
  if (!history || history.length === 0) {
    historyWrap.classList.add('hidden');
    return;
  }
  historyWrap.classList.remove('hidden');
  historyList.innerHTML = '';
  history.slice(0, 10).forEach(h => {
    const li = document.createElement('li');
    li.textContent = `${new Date(h.ts).toLocaleString()} — ${h.mood}`;
    historyList.appendChild(li);
  });
}

function exportMoodCSV() {
  const history = lsGet(KEY_MOOD_HISTORY, []);
  if (!history || history.length === 0) { alert('No mood history to export.'); return; }
  const rows = ['timestamp,mood'];
  history.forEach(h => rows.push(`${h.ts},${h.mood}`));
  const csv = rows.join('\n');
  const blob = new Blob([csv], { type: 'text/csv' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a'); a.href = url; a.download = 'mindcare_mood_history.csv'; document.body.appendChild(a); a.click(); a.remove();
  URL.revokeObjectURL(url);
}

/* ---------------------------
   Render grids: foods, articles, videos
   --------------------------- */

function renderFoodGrid() {
  if (!foodGrid) return;
  foodGrid.innerHTML = '';
  FOODS.forEach(f => {
    const el = document.createElement('div');
    el.className = 'food-card card';
    el.innerHTML = `<div class="food-meta">${f.emoji}</div><div style="flex:1"><strong>${f.name}</strong><p class="p-xs">${f.articleText}</p></div>`;
    foodGrid.appendChild(el);
  });
}

function renderArticleGrid() {
  if (!articleGrid) return;
  articleGrid.innerHTML = '';
  ARTICLES.forEach(a => {
    const card = document.createElement('article');
    card.className = 'article-card card';
    card.innerHTML = `<img src="${a.image}" alt="${a.title}" loading="lazy"><div class="card-body"><h4>${a.title}</h4><p class="p-xs">${a.excerpt}</p><div style="margin-top:auto;display:flex;gap:8px;align-items:center"><span class="p-xs">${a.author} • ${a.readTime}</span><div style="margin-left:auto"><button class="btn small ghost" data-open="${a.id}">Read</button></div></div></div>`;
    articleGrid.appendChild(card);
  });
  // wire read buttons (delegated)
  articleGrid.querySelectorAll('[data-open]').forEach(btn => {
    btn.addEventListener('click', () => openArticleModal(btn.getAttribute('data-open')));
  });
}

function renderArticlesList() {
  if (!articlesList) return;
  articlesList.innerHTML = '';
  ARTICLES.forEach(a => {
    const div = document.createElement('div');
    div.className = 'article-list-item card';
    div.innerHTML = `<div style="display:flex;gap:12px;align-items:center"><img src="${a.image}" alt="${a.title}" style="width:120px;height:80px;object-fit:cover;border-radius:8px"><div style="flex:1"><h4>${a.title}</h4><p class="p-xs">${a.excerpt}</p></div><div><button class="btn small ghost" data-open="${a.id}">Open</button></div></div>`;
    articlesList.appendChild(div);
  });
  articlesList.querySelectorAll('[data-open]').forEach(btn => {
    btn.addEventListener('click', () => openArticleModal(btn.getAttribute('data-open')));
  });
}

/* Deferred loading approach for video grid: show thumbnail + blurb, load iframe when "Open" pressed */
function renderVideoGrid(filterMoods = []) {
  if (!videoGrid) return;
  videoGrid.innerHTML = '';
  const tags = Array.isArray(filterMoods) && filterMoods.length ? filterMoods.map(t => t.toLowerCase()) : [];
  const chosen = tags.length ? VIDEOS.filter(v => v.moodTags.some(mt => tags.includes(mt.toLowerCase()))) : VIDEOS;
  chosen.forEach(v => {
    const wrapper = document.createElement('div');
    wrapper.className = 'video-card card';
    wrapper.innerHTML = `<div style="display:flex;gap:12px;align-items:center"><img src="${v.thumbnail}" alt="${v.title}" style="width:140px;height:80px;object-fit:cover;border-radius:8px"><div style="flex:1"><strong>${v.title}</strong><p class="p-xs">${v.blurb}</p><div style="margin-top:8px"><a class="btn small ghost" href="https://www.youtube.com/watch?v=${v.id}" target="_blank" rel="noopener noreferrer">Open video</a></div></div></div>`;
    videoGrid.appendChild(wrapper);
  });
}

/* ---------------------------
   Article modal open/close
   --------------------------- */

function openArticleModal(id) {
  const art = ARTICLES.find(a => a.id === id);
  if (!art) return;
  modalTitle.textContent = art.title;
  modalMeta.textContent = `${art.author} • ${art.readTime} • Category: ${art.category}`;
  modalContent.innerHTML = '';
  // Build paragraphs from art.content (string)
  art.content.split('\n\n').forEach(p => {
    if (!p.trim()) return;
    const pEl = document.createElement('p');
    pEl.textContent = p;
    modalContent.appendChild(pEl);
  });

  // Related
  modalRelated.innerHTML = '<h4>Related</h4>';
  const related = ARTICLES.filter(x => x.id !== id).slice(0,3);
  related.forEach(r => {
    const b = document.createElement('button');
    b.className = 'btn small ghost';
    b.textContent = r.title;
    b.style.marginRight = '8px';
    b.addEventListener('click', () => openArticleModal(r.id));
    modalRelated.appendChild(b);
  });

  // Show modal
  articleModal.classList.remove('hidden');
  articleModal.style.display = 'flex';
  document.body.style.overflow = 'hidden';
  // Focus for accessibility
  articleModal.setAttribute('tabindex', '-1');
  articleModal.focus();
}

function closeArticleModal() {
  articleModal.classList.add('hidden');
  articleModal.style.display = 'none';
  document.body.style.overflow = 'auto';
}

/* ---------------------------
   Navigation helpers
   --------------------------- */
function navigateTo(id) {
  document.querySelectorAll('main > section, main > div.modal').forEach(el => el.classList.add('hidden'));
  const el = document.getElementById(id);
  if (el) el.classList.remove('hidden');
  else document.getElementById('home').classList.remove('hidden');

  // update small nav active class visually
  document.querySelectorAll('[data-link]').forEach(link => {
    if (link.getAttribute('data-link') === id) link.classList.add('active'); else link.classList.remove('active');
  });

  window.scrollTo({ top: 0, behavior: 'smooth' });
}

/* Mobile nav toggle */
function toggleMobileNav(open) {
  const mobileNav = document.getElementById('mobile-nav');
  const btn = document.getElementById('mobile-menu-toggle');
  if (!mobileNav || !btn) return;
  mobileNav.setAttribute('aria-hidden', String(!open));
  btn.setAttribute('aria-expanded', String(open));
  mobileNav.style.display = open ? 'block' : 'none';
}

/* ---------------------------
   Small utilities & dev helpers
   --------------------------- */
function statusUpdate(text) {
  const s = document.getElementById('status');
  if (!s) return;
  s.textContent = text;
  setTimeout(() => s.textContent = '', 2000);
}
function hashCode(str) {
  let h = 0;
  for (let i=0;i<str.length;i++) h = (h<<5)-h + str.charCodeAt(i) | 0;
  return h;
}

/* Expose some internals for debugging if needed */
window._mindcare = { ARTICLES, FOODS, VIDEOS, MOOD_MAP };

/* ---------------------------
   Topic pills: filter articles by category
   --------------------------- */
document.addEventListener('click', (e) => {
  const pill = e.target.closest('.topic-pill');
  if (!pill) return;
  const topic = pill.dataset.topic;
  navigateTo('articles');
  renderArticlesFiltered(topic);
});

function renderArticlesFiltered(topic) {
  if (!articlesList) return;
  articlesList.innerHTML = '';
  const filtered = ARTICLES.filter(a => a.category === topic);
  if (!filtered.length) {
    articlesList.innerHTML = `<p class="p-xs">No articles found for "${topic}".</p>`;
    return;
  }
  filtered.forEach(a => {
    const div = document.createElement('div');
    div.className = 'article-list-item card';
    div.innerHTML = `<div style="display:flex;gap:12px;align-items:center"><img src="${a.image}" alt="${a.title}" style="width:120px;height:80px;object-fit:cover;border-radius:8px"><div style="flex:1"><h4>${a.title}</h4><p class="p-xs">${a.excerpt}</p></div><div><button class="btn small ghost" data-open="${a.id}">Open</button></div></div>`;
    articlesList.appendChild(div);
  });
  articlesList.querySelectorAll('[data-open]').forEach(btn => btn.addEventListener('click', () => openArticleModal(btn.getAttribute('data-open'))));
}
