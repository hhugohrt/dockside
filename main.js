// Lien du fichier d'installation (dernière release GitHub)
const DOWNLOAD_URL = 'https://github.com/hhugohrt/dockside/releases/latest/download/Grwoth-Interface-Setup.exe';
for (const a of document.querySelectorAll('[data-dl]')) a.href = DOWNLOAD_URL;

// ---------- Langue : anglais par défaut, français au choix ----------
const FR = {
  'nav.features': 'Fonctions', 'nav.demo': 'Aperçu', 'nav.install': 'Installer', 'nav.faq': 'Questions', 'nav.cta': 'Télécharger',
  'hero.chip': 'Gratuit · Windows 10 et 11',
  'hero.title': 'Ton bureau Windows,<br><em>enfin beau.</em>',
  'hero.lead': "Un dock fluide, des widgets que tu poses où tu veux et une île vivante en haut de l'écran. Grwoth Interface remplace la barre des tâches sans rien casser.",
  'store.small': 'Télécharger sur',
  'hero.see': 'Voir en direct',
  'hero.meta': 'Version 1.3.1 · 122 Mo · Installation en un clic',
  'demo.kicker': 'Aperçu en direct', 'demo.title': 'Essaie-le, <em>ici même.</em>', 'demo.hint': 'Passe la souris sur le dock, clique sur une icône',
  'w.weather': 'Nuageux<br>H : 9° B : 1°', 'w.day': 'SAMEDI', 'w.cal': "Aucun événement aujourd'hui",
  'feat.kicker': 'Fonctions', 'feat.title': 'Trois choses, <em>bien faites.</em>',
  'f1.t': 'Le dock', 'f1.p': "Tes apps grossissent sous la souris, rebondissent à l'ouverture et un point montre celles qui tournent. Il se range quand une fenêtre passe en plein écran et revient dès que tu touches le bas.",
  'f2.t': 'Les widgets', 'f2.p': 'Météo, calendrier, horloges du monde, bourse, rappels, notes, minuteur, photos… Glisse-les où tu veux : des guides les alignent tout seuls. Trois styles : verre, clair ou sombre.',
  'f3.t': "L'île", 'f3.p': "Une pastille noire en haut de l'écran qui prend vie : pochette et contrôles de ta musique, minuteur, recharge… Et un mixeur pour régler le son de chaque app (musique, Discord, navigateur) séparément.",
  'd1.t': 'Léger', 'd1.p': 'Tourne discrètement en fond.',
  'd2.t': 'Réversible', 'd2.p': 'La désinstallation remet la barre des tâches Windows.',
  'd3.t': 'Hors ligne', 'd3.p': 'Pas de compte. Tout reste sur ton PC.',
  'd4.t': 'À ton goût', 'd4.p': "Une fenêtre Réglages pour le dock, les apps, les widgets et l'île.",
  'ins.kicker': 'Installation', 'ins.title': 'Prêt en <em>une minute.</em>',
  's1': '<b>Télécharge</b> <code>Grwoth-Interface-Setup.exe</code>.',
  's2': "<b>Lance-le.</b> Si Windows affiche « Windows a protégé votre ordinateur », clique sur <em>Informations complémentaires</em> puis <em>Exécuter quand même</em>. C'est normal pour une nouvelle app.",
  's3': "<b>C'est prêt.</b> Le dock apparaît en bas. Clic droit dessus pour les réglages, <kbd>Ctrl</kbd> <kbd>Alt</kbd> <kbd>W</kbd> pour modifier les widgets.",
  'faq.kicker': 'Questions', 'faq.title': 'Tes questions, <em>nos réponses.</em>',
  'q1': "C'est vraiment gratuit ?", 'a1': "Oui. Pas d'abonnement, pas de compte, pas de pub.",
  'q2': 'Est-ce que ça marche sur mon PC ?', 'a2': "Sur Windows 10 et Windows 11, en 64 bits. Le dock et l'île s'adaptent à ton écran, 4K comprise.",
  'q3': 'Je peux garder la barre des tâches Windows ?', 'a3': 'Oui : clic droit sur le dock, puis décoche « Cacher la barre des tâches Windows ».',
  'q4': 'Comment je le désinstalle ?', 'a4': 'Paramètres › Applications › Grwoth Interface › Désinstaller. La barre des tâches Windows revient automatiquement.',
  'q5': 'Pourquoi mon antivirus le signale ?', 'a5': "Grwoth Interface pilote les fenêtres et la barre des tâches de Windows, ce que certains antivirus jugent suspect par prudence. L'app ne lit rien d'autre et n'envoie rien sur Internet, à part la météo et la bourse si tu utilises ces widgets.",
  'fin.note': 'Pour ceux qui tiennent à leur bureau.',
  'fin.lets': 'On y va', 'fin.title': 'Change de <em>bureau.</em>',
  'foot': 'Projet indépendant, sans lien avec Microsoft ni Apple.',
};
const META = {
  en: { title: document.title, desc: document.querySelector('meta[name=description]').content },
  fr: { title: "Grwoth Interface : un dock, des widgets et une île animée pour Windows", desc: "Grwoth Interface transforme le bureau de Windows : un dock fluide, des widgets à poser où tu veux et une île animée pour ta musique, tes minuteurs et le son de chaque app. Gratuit." },
};
const nodes = [...document.querySelectorAll('[data-i18n]')];
for (const n of nodes) n.dataset.en = n.innerHTML; // le texte anglais d'origine
function setLang(l) {
  document.documentElement.lang = l;
  for (const n of nodes) n.innerHTML = l === 'fr' ? (FR[n.dataset.i18n] ?? n.dataset.en) : n.dataset.en;
  document.title = META[l].title;
  document.querySelector('meta[name=description]').content = META[l].desc;
  try { localStorage.setItem('lang', l); } catch {}
}
let saved = null;
try { saved = localStorage.getItem('lang'); } catch {}
if (saved === 'fr') setLang('fr');
document.querySelector('.lang').addEventListener('click', () => setLang(document.documentElement.lang === 'fr' ? 'en' : 'fr'));

// ---------- Arène d'icônes ----------
const G = {
  weather: '<path d="M7.5 18.5h9a3.5 3.5 0 0 0 .4-7A5 5 0 0 0 7.3 10a4.3 4.3 0 0 0 .2 8.5Z" fill="#fff"/><circle cx="16.5" cy="7" r="3" fill="#ffd60a"/>',
  calendar: '<rect x="3.5" y="4.5" width="17" height="16" rx="3" fill="#fff"/><path d="M3.5 7.5a3 3 0 0 1 3-3h11a3 3 0 0 1 3 3v1.5h-17Z" fill="#ff3b30"/><text x="12" y="18" text-anchor="middle" font-size="8.5" font-weight="600" font-family="-apple-system,Inter,sans-serif" fill="#1c1c1e">12</text>',
  clock: '<circle cx="12" cy="12" r="8.5" fill="#fff"/><path d="M12 7v5l3.2 2" stroke="#1c1c1e" stroke-width="1.8" stroke-linecap="round" fill="none"/>',
  music: '<path d="M9 17.5V6.8l10-2.3v10.6" stroke="#fff" stroke-width="2" fill="none" stroke-linejoin="round"/><circle cx="7" cy="17.5" r="2.5" fill="#fff"/><circle cx="17" cy="15.1" r="2.5" fill="#fff"/>',
  timer: '<circle cx="12" cy="13" r="7.5" fill="none" stroke="#fff" stroke-width="2"/><path d="M12 13V9M10 3.5h4" stroke="#fff" stroke-width="2" stroke-linecap="round"/>',
  notes: '<rect x="5" y="3.5" width="14" height="17" rx="2.5" fill="#fff"/><path d="M8 9h8M8 12.5h8M8 16h5" stroke="#c7a600" stroke-width="1.5" stroke-linecap="round"/>',
  stocks: '<path d="M3.5 17 9 11.5l3.5 3L20.5 7" stroke="#fff" stroke-width="2.2" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M15.5 7h5v5" stroke="#fff" stroke-width="2.2" fill="none" stroke-linecap="round" stroke-linejoin="round"/>',
  volume: '<path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4Z" fill="#fff"/><path d="M15 9a4 4 0 0 1 0 6M17.5 6.5a7.5 7.5 0 0 1 0 11" stroke="#fff" stroke-width="1.8" fill="none" stroke-linecap="round"/>',
  photos: '<g fill-opacity=".92"><ellipse cx="12" cy="7" rx="2.6" ry="4" fill="#ffd60a"/><ellipse cx="12" cy="17" rx="2.6" ry="4" fill="#5e5ce6"/><ellipse cx="7" cy="12" rx="4" ry="2.6" fill="#34c759"/><ellipse cx="17" cy="12" rx="4" ry="2.6" fill="#ff3b30"/></g>',
  moon: '<path d="M15.5 17.5A7 7 0 0 1 10 5a7 7 0 1 0 9 9 7 7 0 0 1-3.5 3.5Z" fill="#fff"/>',
  battery: '<rect x="3" y="8" width="16" height="8" rx="2.5" fill="none" stroke="#fff" stroke-width="1.8"/><rect x="5" y="10" width="9" height="4" rx="1" fill="#fff"/><path d="M20.5 10.5v3" stroke="#fff" stroke-width="1.8" stroke-linecap="round"/>',
  check: '<circle cx="12" cy="12" r="8.5" fill="#fff"/><path d="m8 12.2 2.7 2.7L16.2 9" stroke="#ff9500" stroke-width="2.2" fill="none" stroke-linecap="round" stroke-linejoin="round"/>',
  folder: '<path d="M3.5 7.5a2 2 0 0 1 2-2h4l2 2h7a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-13a2 2 0 0 1-2-2Z" fill="#fff"/>',
  gear: '<circle cx="12" cy="12" r="3" fill="none" stroke="#fff" stroke-width="2"/><path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M5.6 18.4l2.1-2.1M16.3 7.7l2.1-2.1" stroke="#fff" stroke-width="2" stroke-linecap="round"/>',
  mic: '<rect x="9" y="3.5" width="6" height="11" rx="3" fill="#fff"/><path d="M6 11.5a6 6 0 0 0 12 0M12 17.5v3" stroke="#fff" stroke-width="1.8" fill="none" stroke-linecap="round"/>',
  globe: '<circle cx="12" cy="12" r="8.5" fill="none" stroke="#fff" stroke-width="1.8"/><path d="M3.5 12h17M12 3.5c-3 3-3 14 0 17M12 3.5c3 3 3 14 0 17" stroke="#fff" stroke-width="1.6" fill="none"/>',
};
const BG = {
  weather: 'linear-gradient(170deg,#5fb2ff,#1f6fe5)',
  calendar: 'linear-gradient(170deg,#ffffff,#e9e9ee)',
  clock: 'linear-gradient(170deg,#3a3a3f,#0e0e10)',
  music: 'linear-gradient(170deg,#ff6b81,#fa2d48)',
  timer: 'linear-gradient(170deg,#ffb340,#ff8a00)',
  notes: 'linear-gradient(170deg,#ffe25c,#ffcc00)',
  stocks: 'linear-gradient(170deg,#3ee07a,#16b350)',
  volume: 'linear-gradient(170deg,#8e8aff,#5e5ce6)',
  photos: 'linear-gradient(170deg,#ffffff,#ececf1)',
  moon: 'linear-gradient(170deg,#6a6cff,#3634c7)',
  battery: 'linear-gradient(170deg,#4cd964,#22a447)',
  check: 'linear-gradient(170deg,#ffffff,#ececf1)',
  folder: 'linear-gradient(170deg,#5ac8fa,#1e9bd7)',
  gear: 'linear-gradient(170deg,#9ea3ad,#5e636e)',
  mic: 'linear-gradient(170deg,#ff7a6b,#ff3b30)',
  globe: 'linear-gradient(170deg,#38d1ff,#0a84ff)',
};
const ORDER = Object.keys(G);
const stage = document.getElementById('stage');
const arena = document.getElementById('arena');
const rows = [ // [nombre de tuiles, hauteur (fraction), profondeur]
  [11, 0.06, -620],
  [9, 0.2, -310],
  [7, 0.38, 0],
];
let k = 0;
const tiles = [];
rows.forEach(([n], r) => {
  for (let i = 0; i < n; i++) {
    const center = r === rows.length - 1 && i === (n - 1) / 2;
    const t = document.createElement('div');
    if (center) {
      t.className = 'tile hero-tile';
      t.innerHTML = '<img src="g-white.png" alt="">';
    } else {
      const g = ORDER[k++ % ORDER.length];
      t.className = 'tile';
      t.style.setProperty('--bg-t', BG[g]);
      t.innerHTML = `<svg viewBox="0 0 24 24">${G[g]}</svg>`;
    }
    t.dataset.r = r; t.dataset.i = i; t.dataset.n = n;
    t.style.setProperty('--d', `${(rows.length - 1 - r) * 0.08 + Math.abs(i - (n - 1) / 2) * 0.05}s`);
    stage.appendChild(t);
    tiles.push(t);
  }
});
function layout() {
  const H = arena.clientHeight;
  const sz = Math.min(76, Math.max(46, innerWidth * 0.066));
  for (const t of tiles) {
    const r = +t.dataset.r, i = +t.dataset.i, n = +t.dataset.n;
    const off = i - (n - 1) / 2;
    const gap = sz * (1.62 + (rows.length - 1 - r) * 0.12);
    const x = off * gap;
    const z = rows[r][2] - Math.abs(off) ** 1.5 * sz * 0.28; // léger arc
    t.style.setProperty('--x', `${x}px`);
    t.style.setProperty('--y', `${H * rows[r][1]}px`);
    t.style.setProperty('--z', `${z}px`);
  }
}
layout();
addEventListener('resize', layout);
const hero = document.querySelector('.hero');
hero.addEventListener('mousemove', (e) => {
  const p = e.clientX / innerWidth - 0.5;
  stage.style.setProperty('--ry', `${(p * 7).toFixed(2)}deg`);
});
hero.addEventListener('mouseleave', () => stage.style.setProperty('--ry', '0deg'));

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
}, { threshold: 0.12 });
for (const el of document.querySelectorAll('.gcard, .details > div, .steps li, .faq details, .final-card, .screen, h2, .kicker')) {
  el.classList.add('reveal');
  io.observe(el);
}
