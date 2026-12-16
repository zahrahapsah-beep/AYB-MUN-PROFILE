/* =========================================================
   AYBÜMUN'27 page — aybumun27.js
   A smaller version of script.js: only what this page needs
   (navbar, phone menu, fade-ins and the countdown).
   ========================================================= */

/* ===================== NAV + MOBILE MENU ===================== */
const nav = document.getElementById('nav'), burger = document.getElementById('burger');
addEventListener('scroll', () => nav.classList.toggle('scrolled', scrollY > 40), {passive:true});
const toggleMenu = (force) => { const open = force ?? !document.body.classList.contains('menu-open');
  document.body.classList.toggle('menu-open', open); burger.classList.toggle('open', open); };
burger.onclick = () => toggleMenu();
document.getElementById('mBackdrop').onclick = () => toggleMenu(false);
document.querySelectorAll('.m-panel a').forEach((a, i) => { a.style.transitionDelay = (150 + i*75) + 'ms'; a.addEventListener('click', () => toggleMenu(false)); });

/* ===================== FADE-IN ===================== */
const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), {rootMargin:'50px', threshold:0});
document.querySelectorAll('.fade').forEach(el => io.observe(el));

/* ===================== COUNTDOWN ===================== */
// Keep this date the same as the one in script.js (main page countdown).
const target = new Date('2027-03-18T09:00:00+03:00').getTime();
const pad = (v, l=2) => String(v).padStart(l, '0');
function tick() {
  const d = Math.max(0, target - Date.now());
  document.getElementById('cdD').textContent = pad(Math.floor(d/864e5), 3);
  document.getElementById('cdH').textContent = pad(Math.floor(d/36e5) % 24);
  document.getElementById('cdM').textContent = pad(Math.floor(d/6e4) % 60);
  document.getElementById('cdS').textContent = pad(Math.floor(d/1e3) % 60);
}
tick(); setInterval(tick, 1000);
