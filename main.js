// Lien du fichier d'installation : à remplacer par l'adresse finale (ex. GitHub Releases)
const DOWNLOAD_URL = 'https://github.com/hhugohrt/dockside/releases/latest/download/Grwoth-Interface-Setup.exe';

for (const a of document.querySelectorAll('[data-dl]')) a.href = DOWNLOAD_URL;

// ---------- Île : enchaîne les états comme dans l'app ----------
const island = document.getElementById('island');
const states = [
  { cls: 'idle', ms: 1800 },
  { cls: 'music', ms: 3200 },
  { cls: 'timer', ms: 2800 },
  { cls: 'mix', ms: 3200 },
];
let si = 0;
function nextState() {
  island.className = 'island s-' + states[si].cls;
  setTimeout(nextState, states[si].ms);
  si = (si + 1) % states.length;
}
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
if (reduce) island.className = 'island s-music';
else nextState();

// Minuteur qui défile
let left = 25 * 60 - 1;
const tt = island.querySelector('.t-time');
const ring = island.querySelector('.ring-v');
const C = 2 * Math.PI * 7.5;
ring.style.strokeDasharray = C;
setInterval(() => {
  left = left > 0 ? left - 1 : 25 * 60;
  tt.textContent = String(Math.floor(left / 60)).padStart(2, '0') + ':' + String(left % 60).padStart(2, '0');
  ring.style.strokeDashoffset = C * (1 - left / (25 * 60));
}, 1000);

// ---------- Dock : agrandissement sous la souris ----------
const dock = document.getElementById('dock');
const icons = [...dock.querySelectorAll('i')];
function magnify(x) {
  for (const ic of icons) {
    const r = ic.getBoundingClientRect();
    const d = Math.abs(x - (r.left + r.width / 2)) / r.width;
    const s = x == null ? 1 : 1 + 0.55 * Math.max(0, 1 - d / 2.6) ** 2;
    ic.style.setProperty('--s', s.toFixed(3));
  }
}
dock.addEventListener('mousemove', (e) => magnify(e.clientX));
dock.addEventListener('mouseleave', () => magnify(null));
for (const ic of icons) {
  ic.addEventListener('click', () => {
    ic.classList.remove('bounce');
    void ic.offsetWidth;
    ic.classList.add('bounce');
  });
}

// ---------- Apparition au défilement ----------
const io = new IntersectionObserver((es) => {
  for (const e of es) if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
}, { threshold: 0.15 });
for (const el of document.querySelectorAll('.card, .details > div, .steps li, .faq details')) io.observe(el);
