/* =========================================================
   Countries page — countries.js
   ========================================================= */

/* ===================== THE COUNTRY LIST ===================== */
// One line per country: [ "Name shown on the page", "flag file name" ]
// The flag file is images/flags/<code>.svg (two-letter country code).
// Keep the list in the order you want it shown.
const countries = [
  ["Algeria",                          "dz"],
  ["Angola",                           "ao"],
  ["Argentina",                        "ar"],
  ["Australia",                        "au"],
  ["Azerbaijan",                       "az"],
  ["Bahamas",                          "bs"],
  ["Bangladesh",                       "bd"],
  ["Belgium",                          "be"],
  ["Bolivia",                          "bo"],
  ["Brazil",                           "br"],
  ["Canada",                           "ca"],
  ["Chile",                            "cl"],
  ["China",                            "cn"],
  ["Colombia",                         "co"],
  ["Costa Rica",                       "cr"],
  ["Cuba",                             "cu"],
  ["Democratic Republic of the Congo", "cd"],
  ["Ecuador",                          "ec"],
  ["Egypt",                            "eg"],
  ["Ethiopia",                         "et"],
  ["France",                           "fr"],
  ["Germany",                          "de"],
  ["Ghana",                            "gh"],
  ["Greece",                           "gr"],
  ["India",                            "in"],
  ["Indonesia",                        "id"],
  ["Iran",                             "ir"],
  ["Iraq",                             "iq"],
  ["Israel",                           "il"],
  ["Italy",                            "it"],
  ["Jamaica",                          "jm"],
  ["Japan",                            "jp"],
  ["Jordan",                           "jo"],
  ["Kazakhstan",                       "kz"],
  ["Kenya",                            "ke"],
  ["Lebanon",                          "lb"],
  ["Malaysia",                         "my"],
  ["Mexico",                           "mx"],
  ["Morocco",                          "ma"],
  ["Netherlands",                      "nl"],
  ["New Zealand",                      "nz"],
  ["Nigeria",                          "ng"],
  ["North Korea",                      "kp"],
  ["Norway",                           "no"],
  ["Pakistan",                         "pk"],
  ["Peru",                             "pe"],
  ["Philippines",                      "ph"],
  ["Poland",                           "pl"],
  ["Qatar",                            "qa"],
  ["Romania",                          "ro"],
  ["Russia",                           "ru"],
  ["Rwanda",                           "rw"],
  ["Saudi Arabia",                     "sa"],
  ["Senegal",                          "sn"],
  ["Singapore",                        "sg"],
  ["Somalia",                          "so"],
  ["South Africa",                     "za"],
  ["South Korea",                      "kr"],
  ["Spain",                            "es"],
  ["Sudan",                            "sd"],
  ["Sweden",                           "se"],
  ["Switzerland",                      "ch"],
  ["Tanzania",                         "tz"],
  ["Tunisia",                          "tn"],
  ["Türkiye",                          "tr"],
  ["Turkmenistan",                     "tm"],
  ["Uganda",                           "ug"],
  ["Ukraine",                          "ua"],
  ["United Arab Emirates",             "ae"],
  ["United Kingdom",                   "gb"],
  ["United States",                    "us"],
  ["Uzbekistan",                       "uz"],
  ["Venezuela",                        "ve"],
  ["Vietnam",                          "vn"],
  ["Yemen",                            "ye"],
];

/* ===================== NAV + MOBILE MENU ===================== */
const nav = document.getElementById('nav'), burger = document.getElementById('burger');
addEventListener('scroll', () => nav.classList.toggle('scrolled', scrollY > 40), {passive:true});
const toggleMenu = (force) => { const open = force ?? !document.body.classList.contains('menu-open');
  document.body.classList.toggle('menu-open', open); burger.classList.toggle('open', open); };
burger.onclick = () => toggleMenu();
document.getElementById('mBackdrop').onclick = () => toggleMenu(false);
document.querySelectorAll('.m-panel a').forEach((a, i) => { a.style.transitionDelay = (150 + i*75) + 'ms'; a.addEventListener('click', () => toggleMenu(false)); });

/* ===================== BUILD THE ROWS ===================== */
// plain() makes text lowercase and removes accents, so "turkiye" finds "Türkiye"
const plain = t => t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
const list = document.getElementById('ctList');
list.innerHTML = countries.map(([name, code]) => `
  <div class="ct-row fade" data-name="${plain(name)}">
    <img class="ct-flag" src="images/flags/${code}.svg" alt="Flag of ${name}" loading="lazy">
    <h2 class="ct-name">${name}</h2>
  </div>`).join('');
document.getElementById('ctCount').textContent = countries.length;

/* ===================== FADE-IN ===================== */
const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), {rootMargin:'50px', threshold:0});
document.querySelectorAll('.fade').forEach(el => io.observe(el));

/* ===================== SEARCH ===================== */
const rows = [...list.children], empty = document.getElementById('ctEmpty');
document.getElementById('ctSearch').addEventListener('input', e => {
  const q = plain(e.target.value.trim());
  let shown = 0;
  rows.forEach(r => { const hit = r.dataset.name.includes(q); r.hidden = !hit; if (hit) { r.classList.add('in'); shown++; } });
  empty.hidden = shown > 0;
});
