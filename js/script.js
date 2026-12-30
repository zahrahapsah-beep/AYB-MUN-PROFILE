/* =========================================================
   AYBÜMUN Club website — script.js
   Everything the site DOES: menus, scroll animations,
   the photo cards, the countdown and the photo gallery.
   ========================================================= */

/* ===================== CONTENT ===================== */
const range = (p, n) => Array.from({length:n}, (_, i) => `${p}-${i+1}`);
const albums = { conf25: range('conf25',11), pc: range('pc',16), welcome: range('welcome',17), mock: range('mock',11), speaking: range('speaking',21) };

const whyItems = [
  ["Build confidence in public speaking", "Practice expressing your ideas clearly and speaking in front of others."],
  ["Strengthen research and critical-thinking skills", "Explore global issues, consider different perspectives, and develop thoughtful solutions."],
  ["Learn diplomacy and negotiation", "Take part in discussions that encourage collaboration, compromise, and respectful debate."],
  ["Meet people with shared interests", "Connect with fellow students who are curious about international affairs and global challenges."],
  ["Grow as a leader and teammate", "Collaborate, take initiative, and contribute to a supportive community."],
  ["Try something new", "Whether you're an experienced delegate or a first-timer, AYBÜMUN is a chance to learn, participate, and have fun."],
];

const journey = [
  { id:"conf25", cat:"MUN Conference · 2025", name:"AYBÜMUN'25", stat:"Our first conference · 125 participants · UNSC & UN Women",
    imgs:["conf25-7","conf25-2","conf25-4"],
    text:"In 2025, we proudly organized our very first Model United Nations conference, bringing together 125 participants for an inspiring experience of diplomacy, debate, and international cooperation. In the United Nations Security Council (UNSC), delegates discussed “The Israel–Iran Conflict and Its Implications for International Peace and Security”, while UN Women addressed “The Situation of Women and Girls in Afghanistan under Taliban Rule”. As our first-ever conference, this milestone marks the beginning of AYBÜMUN’s journey in creating a platform for future diplomats, leaders, and globally minded students." },
  { id:"pc", cat:"Practice Conference · 2025", name:"AYBÜMUN'PC", stat:"≈ 50 participants · formal debate, negotiation & committee sessions",
    imgs:["pc-12","pc-8","pc-4"],
    text:"AYBÜMUN successfully organized its 2025 Practice Conference (AYBÜMUNPC), bringing together approximately 50 participants for an engaging simulation of international diplomacy. Delegates took part in formal debates, negotiations, and committee sessions, gaining hands-on experience in Rules of Procedure, public speaking, and policy-making — strengthening their skills and preparing for future Model United Nations conferences." },
  { id:"welcome", cat:"Club Event", name:"Welcoming Meeting", stat:"Meeting new members and kicking off the season together",
    imgs:["welcome-1","welcome-16","welcome-8"],
    text:"Our Welcoming Meeting brought new and returning members together to get to know the AYBÜMUN team, learn what Model United Nations is about, and kick off a new season of diplomacy and debate." },
  { id:"mock", cat:"Club Event", name:"1st Mock Debate", stat:"Placards up — our members' first taste of committee debate",
    imgs:["mock-1","mock-11","mock-6"],
    text:"At our 1st Mock Debate, members stepped into the roles of country delegates, raised their placards, and practised the Rules of Procedure in a real committee setting, with chairs guiding the session." },
  { id:"speaking", cat:"Club Event", name:"Speaking Club: Diplomatic Deception", stat:"MUN Procedure Crash Course and Game Night",
    imgs:["speaking-3","speaking-6","speaking-1"],
    text:"A night of coffee, laughter, games, and great conversation in a humble coffee shop around Kızılay. It was a night to remember." },
];

/* ===================== NAV + MOBILE MENU ===================== */
const nav = document.getElementById('nav'), burger = document.getElementById('burger');
addEventListener('scroll', () => nav.classList.toggle('scrolled', scrollY > 40), {passive:true});
const toggleMenu = (force) => { const open = force ?? !document.body.classList.contains('menu-open');
  document.body.classList.toggle('menu-open', open); burger.classList.toggle('open', open); };
burger.onclick = () => toggleMenu();
document.getElementById('mBackdrop').onclick = () => toggleMenu(false);
document.querySelectorAll('.m-panel a').forEach((a, i) => { a.style.transitionDelay = (150 + i*75) + 'ms'; a.addEventListener('click', () => toggleMenu(false)); });
document.querySelector('.m-panel .btn-white').style.transitionDelay = '450ms';


/* ===================== MARQUEE ===================== */
const marqueePics = ["conf25-1","pc-8","welcome-8","mock-3","conf25-6","pc-15","welcome-12","mock-5","conf25-9","pc-2","welcome-4",
                     "mock-8","conf25-11","pc-10","welcome-14","mock-2","conf25-5","pc-13","welcome-3","mock-10","pc-6"];
const fillRow = (el, list) => { el.innerHTML = [...list, ...list, ...list].map(p => `<img src="images/small/${p}.jpg" alt="" loading="lazy">`).join(''); };
const row1 = document.getElementById('row1'), row2 = document.getElementById('row2'), mq = document.querySelector('.marquee');
fillRow(row1, marqueePics.slice(0, 11)); fillRow(row2, marqueePics.slice(11));

/* ===================== FADE-IN ===================== */
const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), {rootMargin:'50px', threshold:0});
const watchFades = () => document.querySelectorAll('.fade:not(.in)').forEach(el => io.observe(el));

/* ===================== WHY JOIN ===================== */
document.getElementById('whyList').innerHTML = whyItems.map(([n, d], i) => `
  <div class="why-item fade" style="--fdl:${i*0.1}s">
    <div class="why-num">${String(i+1).padStart(2,'0')}</div>
    <div><div class="why-name">${n}</div><p class="why-desc">${d}</p></div>
  </div>`).join('');

/* ===================== JOURNEY CARDS ===================== */
const cardsEl = document.getElementById('cards'), N = journey.length;
cardsEl.innerHTML = journey.map((j, i) => `
  <div class="card-wrap" ${j.id === 'welcome' ? 'id="events"' : ''}>
    <article class="card" style="top:${i*28}px;position:relative">
      <div class="card-top">
        <div class="card-num">${String(i+1).padStart(2,'0')}</div>
        <div class="card-meta"><div class="card-cat">${j.cat}</div><div class="card-name">${j.name}</div><div class="card-stat">${j.stat}</div></div>
        <button class="ghost" data-album="${i}">View gallery</button>
      </div>
      <div class="card-imgs">
        <div class="card-left"><img src="images/small/${j.imgs[0]}.jpg" alt="${j.name}" loading="lazy"><img src="images/small/${j.imgs[1]}.jpg" alt="${j.name}" loading="lazy"></div>
        <div class="card-right"><img src="images/small/${j.imgs[2]}.jpg" alt="${j.name}" loading="lazy"></div>
      </div>
    </article>
  </div>`).join('');
const cardWraps = [...cardsEl.querySelectorAll('.card-wrap')];

/* ===================== ANIMATED TEXT (per character) ===================== */
const animText = document.getElementById('animText');
const raw = animText.textContent.trim();
animText.innerHTML = raw.split(' ').map(w => `<span class="w">${[...w].map(c => `<span class="c">${c}</span>`).join('')}</span>`).join(' ');
const chars = [...animText.querySelectorAll('.c')];

/* ===================== SCROLL-DRIVEN LOOP ===================== */
const clamp = (v, a=0, b=1) => Math.min(b, Math.max(a, v));
function onScroll() {
  const vh = innerHeight;
  // marquee rows move in opposite directions
  const off = (scrollY - mq.offsetTop + vh) * 0.3;
  row1.style.transform = `translate3d(${off - 200}px,0,0)`;
  row2.style.transform = `translate3d(${-(off - 200)}px,0,0)`;
  // character reveal: offset ['start 0.8', 'end 0.2']
  const r = animText.getBoundingClientRect();
  const p = clamp((vh*0.8 - r.top) / (r.height + vh*0.6));
  const n = chars.length;
  for (let i = 0; i < n; i++) {
    const s = i/n - 0.1, e = i/n + 0.05;
    chars[i].style.opacity = 0.2 + 0.8 * clamp((p - s) / (e - s));
  }
  // sticky cards scale down as the next cards slide over them
  cardWraps.forEach((w, i) => {
    const target = 1 - (N - 1 - i) * 0.03;
    const passed = clamp(-(w.getBoundingClientRect().top - 128) / (w.offsetHeight * Math.max(1, N - 1 - i)));
    w.firstElementChild.style.transform = `scale(${1 - (1 - target) * passed})`;
  });
}
let ticking = false;
addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(() => { onScroll(); ticking = false; }); } }, {passive:true});
addEventListener('resize', onScroll);

/* ===================== COUNTDOWN (AYBÜMUN'27) ===================== */
// First day of the conference, 09:00 Türkiye time. Keep it the same as in aybumun27.js.
const target = new Date('2027-03-19T09:00:00+03:00').getTime();
const pad = (v, l=2) => String(v).padStart(l, '0');
function tick() {
  const d = Math.max(0, target - Date.now());
  document.getElementById('cdD').textContent = pad(Math.floor(d/864e5), 3);
  document.getElementById('cdH').textContent = pad(Math.floor(d/36e5) % 24);
  document.getElementById('cdM').textContent = pad(Math.floor(d/6e4) % 60);
  document.getElementById('cdS').textContent = pad(Math.floor(d/1e3) % 60);
}
tick(); setInterval(tick, 1000);

/* ===================== LIGHTBOX ===================== */
const lb = document.getElementById('lb'), lbFrame = document.getElementById('lbFrame'), lbStrip = document.getElementById('lbStrip');
let pics = [], cur = 0;
function show(i) {
  cur = (i + pics.length) % pics.length;
  // a fresh <img> each time; falls back to the medium copy if the full one is missing
  lbFrame.innerHTML = `<img src="images/full/${pics[cur]}.jpg" alt="" style="opacity:0" onload="this.style.opacity=1" onerror="this.onerror=null;this.src=this.src.replace('/full/','/small/')">`;
  [...lbStrip.children].forEach((t, j) => t.classList.toggle('on', j === cur));
  lbStrip.children[cur]?.scrollIntoView({inline:'center', block:'nearest', behavior:'smooth'});
}
function openAlbum(k) {
  const j = journey[k]; pics = albums[j.id];
  document.getElementById('lbTitle').textContent = j.name;
  document.getElementById('lbText').textContent = j.text;
  lbStrip.innerHTML = pics.map((p, i) => `<img src="images/small/${p}.jpg" alt="" data-i="${i}">`).join('');
  lb.classList.add('open'); document.body.style.overflow = 'hidden'; show(0);
}
const closeLb = () => { lb.classList.remove('open'); document.body.style.overflow = ''; };
cardsEl.addEventListener('click', e => { const b = e.target.closest('[data-album]'); if (b) openAlbum(+b.dataset.album); });
lbStrip.addEventListener('click', e => { if (e.target.dataset.i) show(+e.target.dataset.i); });
document.getElementById('lbPrev').onclick = () => show(cur - 1);
document.getElementById('lbNext').onclick = () => show(cur + 1);
document.getElementById('lbClose').onclick = closeLb;
addEventListener('keydown', e => { if (!lb.classList.contains('open')) return;
  if (e.key === 'Escape') closeLb(); if (e.key === 'ArrowRight') show(cur + 1); if (e.key === 'ArrowLeft') show(cur - 1); });

watchFades(); onScroll();
