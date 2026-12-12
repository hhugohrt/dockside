// Lien du fichier d'installation (dernière release GitHub)
const DOWNLOAD_URL = 'https://github.com/hhugohrt/dockside/releases/latest/download/Grwoth-Interface-Setup.exe';
for (const a of document.querySelectorAll('[data-dl]')) a.href = DOWNLOAD_URL;

// ---------- Langue : anglais par défaut, français au choix ----------
const FR = {
  'nav.features': 'Fonctions', 'nav.demo': 'Aperçu', 'nav.install': 'Installer', 'nav.faq': 'Questions', 'nav.reviews': 'Avis',
  'rev.kicker': 'Avis', 'rev.title': "Ce qu'ils <em>en pensent.</em>", 'rev.empty': "Pas encore d'avis. Sois le premier à dire ce que tu en penses.",
  'rev.form': 'Laisser un avis', 'rev.name': 'Ton prénom', 'rev.text': "Qu'est-ce qui te plaît ? Qu'est-ce que tu changerais ?",
  'rev.send': 'Publier mon avis', 'rev.note': "Pas besoin de compte. Ton avis s'affiche tout de suite.",
  'rev.avg': 'sur 5', 'rev.count': 'avis', 'nav.cta': 'Télécharger',
  'hero.title': 'Ton bureau Windows,<br><em>enfin beau.</em>',
  'hero.lead': "Un dock fluide, des widgets que tu poses où tu veux et une île vivante en haut de l'écran. Grwoth Interface remplace la barre des tâches sans rien casser.",
  'store.small': 'Télécharger sur',
  'hero.see': 'Voir en direct',
  'ss.q': '<b>Windows affiche une alerte ?</b> <u>Clique ici pour comprendre pourquoi</u>',
  'ss.a': "C'est normal : l'app est nouvelle et pas encore signée, donc Windows ne la connaît pas. Sur l'écran bleu, clique sur <b>Informations complémentaires</b> puis <b>Exécuter quand même</b>. Si ton navigateur bloque le téléchargement, choisis <b>Conserver</b>. La signature arrive bientôt.",
  'q6': 'Comment vous contacter ?',
  'a6': 'Écris-nous à <a href="mailto:hello@grwoth.io">hello@grwoth.io</a> : une question, un bug, une idée, on lit tout.',
  'hero.meta': 'Version 1.7.0 · Windows 10 et 11 · 124 Mo · Installation en un clic',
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
const phs = [...document.querySelectorAll('[data-i18n-ph]')];
for (const n of phs) n.dataset.en = n.placeholder;
for (const n of nodes) n.dataset.en = n.innerHTML; // le texte anglais d'origine
function setLang(l) {
  document.documentElement.lang = l;
  for (const n of nodes) n.innerHTML = l === 'fr' ? (FR[n.dataset.i18n] ?? n.dataset.en) : n.dataset.en;
  for (const n of phs) n.placeholder = l === 'fr' ? (FR[n.dataset.i18nPh] ?? n.dataset.en) : n.dataset.en;
  if (window.renderReviews) window.renderReviews();
  document.title = META[l].title;
  document.querySelector('meta[name=description]').content = META[l].desc;
  try { localStorage.setItem('lang', l); } catch {}
}
let saved = null;
try { saved = localStorage.getItem('lang'); } catch {}
if (saved === 'fr') setLang('fr');
document.querySelector('.lang').addEventListener('click', () => setLang(document.documentElement.lang === 'fr' ? 'en' : 'fr'));

// ---------- Arène d'icônes ----------
// Vraies icônes : PNG pour les apps du dock, logos officiels (simple-icons, CC0) pour les autres
const BRANDS = {"youtube":{"bg":"#fff","fg":"#FF0000","d":"M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"},"netflix":{"bg":"linear-gradient(170deg,#1a1a1a,#000)","fg":"#E50914","d":"m5.398 0 8.348 23.602c2.346.059 4.856.398 4.856.398L10.113 0H5.398zm8.489 0v9.172l4.715 13.33V0h-4.715zM5.398 1.5V24c1.873-.225 2.81-.312 4.715-.398V14.83L5.398 1.5z"},"steam":{"bg":"linear-gradient(170deg,#2a475e,#171a21)","fg":"#fff","d":"M11.979 0C5.678 0 .511 4.86.022 11.037l6.432 2.658c.545-.371 1.203-.59 1.912-.59.063 0 .125.004.188.006l2.861-4.142V8.91c0-2.495 2.028-4.524 4.524-4.524 2.494 0 4.524 2.031 4.524 4.527s-2.03 4.525-4.524 4.525h-.105l-4.076 2.911c0 .052.004.105.004.159 0 1.875-1.515 3.396-3.39 3.396-1.635 0-3.016-1.173-3.331-2.727L.436 15.27C1.862 20.307 6.486 24 11.979 24c6.627 0 11.999-5.373 11.999-12S18.605 0 11.979 0zM7.54 18.21l-1.473-.61c.262.543.714.999 1.314 1.25 1.297.539 2.793-.076 3.332-1.375.263-.63.264-1.319.005-1.949s-.75-1.121-1.377-1.383c-.624-.26-1.29-.249-1.878-.03l1.523.63c.956.4 1.409 1.5 1.009 2.455-.397.957-1.497 1.41-2.454 1.012H7.54zm11.415-9.303c0-1.662-1.353-3.015-3.015-3.015-1.665 0-3.015 1.353-3.015 3.015 0 1.665 1.35 3.015 3.015 3.015 1.663 0 3.015-1.35 3.015-3.015zm-5.273-.005c0-1.252 1.013-2.266 2.265-2.266 1.249 0 2.266 1.014 2.266 2.266 0 1.251-1.017 2.265-2.266 2.265-1.253 0-2.265-1.014-2.265-2.265z"},"telegram":{"bg":"linear-gradient(170deg,#3cb4ea,#1d93d2)","fg":"#fff","d":"M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"},"instagram":{"bg":"radial-gradient(circle at 30% 107%,#fdf497 0%,#fd5949 45%,#d6249f 60%,#285AEB 90%)","fg":"#fff","d":"M7.0301.084c-1.2768.0602-2.1487.264-2.911.5634-.7888.3075-1.4575.72-2.1228 1.3877-.6652.6677-1.075 1.3368-1.3802 2.127-.2954.7638-.4956 1.6365-.552 2.914-.0564 1.2775-.0689 1.6882-.0626 4.947.0062 3.2586.0206 3.6671.0825 4.9473.061 1.2765.264 2.1482.5635 2.9107.308.7889.72 1.4573 1.388 2.1228.6679.6655 1.3365 1.0743 2.1285 1.38.7632.295 1.6361.4961 2.9134.552 1.2773.056 1.6884.069 4.9462.0627 3.2578-.0062 3.668-.0207 4.9478-.0814 1.28-.0607 2.147-.2652 2.9098-.5633.7889-.3086 1.4578-.72 2.1228-1.3881.665-.6682 1.0745-1.3378 1.3795-2.1284.2957-.7632.4966-1.636.552-2.9124.056-1.2809.0692-1.6898.063-4.948-.0063-3.2583-.021-3.6668-.0817-4.9465-.0607-1.2797-.264-2.1487-.5633-2.9117-.3084-.7889-.72-1.4568-1.3876-2.1228C21.2982 1.33 20.628.9208 19.8378.6165 19.074.321 18.2017.1197 16.9244.0645 15.6471.0093 15.236-.005 11.977.0014 8.718.0076 8.31.0215 7.0301.0839m.1402 21.6932c-1.17-.0509-1.8053-.2453-2.2287-.408-.5606-.216-.96-.4771-1.3819-.895-.422-.4178-.6811-.8186-.9-1.378-.1644-.4234-.3624-1.058-.4171-2.228-.0595-1.2645-.072-1.6442-.079-4.848-.007-3.2037.0053-3.583.0607-4.848.05-1.169.2456-1.805.408-2.2282.216-.5613.4762-.96.895-1.3816.4188-.4217.8184-.6814 1.3783-.9003.423-.1651 1.0575-.3614 2.227-.4171 1.2655-.06 1.6447-.072 4.848-.079 3.2033-.007 3.5835.005 4.8495.0608 1.169.0508 1.8053.2445 2.228.408.5608.216.96.4754 1.3816.895.4217.4194.6816.8176.9005 1.3787.1653.4217.3617 1.056.4169 2.2263.0602 1.2655.0739 1.645.0796 4.848.0058 3.203-.0055 3.5834-.061 4.848-.051 1.17-.245 1.8055-.408 2.2294-.216.5604-.4763.96-.8954 1.3814-.419.4215-.8181.6811-1.3783.9-.4224.1649-1.0577.3617-2.2262.4174-1.2656.0595-1.6448.072-4.8493.079-3.2045.007-3.5825-.006-4.848-.0608M16.953 5.5864A1.44 1.44 0 1 0 18.39 4.144a1.44 1.44 0 0 0-1.437 1.4424M5.8385 12.012c.0067 3.4032 2.7706 6.1557 6.173 6.1493 3.4026-.0065 6.157-2.7701 6.1506-6.1733-.0065-3.4032-2.771-6.1565-6.174-6.1498-3.403.0067-6.156 2.771-6.1496 6.1738M8 12.0077a4 4 0 1 1 4.008 3.9921A3.9996 3.9996 0 0 1 8 12.0077"},"tiktok":{"bg":"linear-gradient(170deg,#1a1a1a,#000)","fg":"#fff","d":"M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z"},"twitch":{"bg":"linear-gradient(170deg,#a970ff,#7c3aed)","fg":"#fff","d":"M11.571 4.714h1.715v5.143H11.57zm4.715 0H18v5.143h-1.714zM6 0L1.714 4.286v15.428h5.143V24l4.286-4.286h3.428L22.286 12V0zm14.571 11.143l-3.428 3.428h-3.429l-3 3v-3H6.857V1.714h13.714Z"},"zoom":{"bg":"linear-gradient(170deg,#3b82ff,#0b5cff)","fg":"#fff","d":"M5.033 14.649H.743a.74.74 0 0 1-.686-.458.74.74 0 0 1 .16-.808L3.19 10.41H1.06A1.06 1.06 0 0 1 0 9.35h3.957c.301 0 .57.18.686.458a.74.74 0 0 1-.161.808L1.51 13.59h2.464c.585 0 1.06.475 1.06 1.06zM24 11.338c0-1.14-.927-2.066-2.066-2.066-.61 0-1.158.265-1.537.686a2.061 2.061 0 0 0-1.536-.686c-1.14 0-2.066.926-2.066 2.066v3.311a1.06 1.06 0 0 0 1.06-1.06v-2.251a1.004 1.004 0 0 1 2.013 0v2.251c0 .586.474 1.06 1.06 1.06v-3.311a1.004 1.004 0 0 1 2.012 0v2.251c0 .586.475 1.06 1.06 1.06zM16.265 12a2.728 2.728 0 1 1-5.457 0 2.728 2.728 0 0 1 5.457 0zm-1.06 0a1.669 1.669 0 1 0-3.338 0 1.669 1.669 0 0 0 3.338 0zm-4.82 0a2.728 2.728 0 1 1-5.458 0 2.728 2.728 0 0 1 5.457 0zm-1.06 0a1.669 1.669 0 1 0-3.338 0 1.669 1.669 0 0 0 3.338 0z"},"x":{"bg":"linear-gradient(170deg,#1a1a1a,#000)","fg":"#fff","d":"M14.234 10.162 22.977 0h-2.072l-7.591 8.824L7.251 0H.258l9.168 13.343L.258 24H2.33l8.016-9.318L16.749 24h6.993zm-2.837 3.299-.929-1.329L3.076 1.56h3.182l5.965 8.532.929 1.329 7.754 11.09h-3.182z"},"gmail":{"bg":"#fff","fg":"#EA4335","d":"M24 5.457v13.909c0 .904-.732 1.636-1.636 1.636h-3.819V11.73L12 16.64l-6.545-4.91v9.273H1.636A1.636 1.636 0 0 1 0 19.366V5.457c0-2.023 2.309-3.178 3.927-1.964L5.455 4.64 12 9.548l6.545-4.91 1.528-1.145C21.69 2.28 24 3.434 24 5.457z"},"github":{"bg":"linear-gradient(170deg,#2b2b2b,#111)","fg":"#fff","d":"M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"},"reddit":{"bg":"linear-gradient(170deg,#ff6a33,#ff4500)","fg":"#fff","d":"M12 0C5.373 0 0 5.373 0 12c0 3.314 1.343 6.314 3.515 8.485l-2.286 2.286C.775 23.225 1.097 24 1.738 24H12c6.627 0 12-5.373 12-12S18.627 0 12 0Zm4.388 3.199c1.104 0 1.999.895 1.999 1.999 0 1.105-.895 2-1.999 2-.946 0-1.739-.657-1.947-1.539v.002c-1.147.162-2.032 1.15-2.032 2.341v.007c1.776.067 3.4.567 4.686 1.363.473-.363 1.064-.58 1.707-.58 1.547 0 2.802 1.254 2.802 2.802 0 1.117-.655 2.081-1.601 2.531-.088 3.256-3.637 5.876-7.997 5.876-4.361 0-7.905-2.617-7.998-5.87-.954-.447-1.614-1.415-1.614-2.538 0-1.548 1.255-2.802 2.803-2.802.645 0 1.239.218 1.712.585 1.275-.79 2.881-1.291 4.64-1.365v-.01c0-1.663 1.263-3.034 2.88-3.207.188-.911.993-1.595 1.959-1.595Zm-8.085 8.376c-.784 0-1.459.78-1.506 1.797-.047 1.016.64 1.429 1.426 1.429.786 0 1.371-.369 1.418-1.385.047-1.017-.553-1.841-1.338-1.841Zm7.406 0c-.786 0-1.385.824-1.338 1.841.047 1.017.634 1.385 1.418 1.385.785 0 1.473-.413 1.426-1.429-.046-1.017-.721-1.797-1.506-1.797Zm-3.703 4.013c-.974 0-1.907.048-2.77.135-.147.015-.241.168-.183.305.483 1.154 1.622 1.964 2.953 1.964 1.33 0 2.47-.81 2.953-1.964.057-.137-.037-.29-.184-.305-.863-.087-1.795-.135-2.769-.135Z"},"snapchat":{"bg":"#FFFC00","fg":"#111","d":"M12.206.793c.99 0 4.347.276 5.93 3.821.529 1.193.403 3.219.299 4.847l-.003.06c-.012.18-.022.345-.03.51.075.045.203.09.401.09.3-.016.659-.12 1.033-.301.165-.088.344-.104.464-.104.182 0 .359.029.509.09.45.149.734.479.734.838.015.449-.39.839-1.213 1.168-.089.029-.209.075-.344.119-.45.135-1.139.36-1.333.81-.09.224-.061.524.12.868l.015.015c.06.136 1.526 3.475 4.791 4.014.255.044.435.27.42.509 0 .075-.015.149-.045.225-.24.569-1.273.988-3.146 1.271-.059.091-.12.375-.164.57-.029.179-.074.36-.134.553-.076.271-.27.405-.555.405h-.03c-.135 0-.313-.031-.538-.074-.36-.075-.765-.135-1.273-.135-.3 0-.599.015-.913.074-.6.104-1.123.464-1.723.884-.853.599-1.826 1.288-3.294 1.288-.06 0-.119-.015-.18-.015h-.149c-1.468 0-2.427-.675-3.279-1.288-.599-.42-1.107-.779-1.707-.884-.314-.045-.629-.074-.928-.074-.54 0-.958.089-1.272.149-.211.043-.391.074-.54.074-.374 0-.523-.224-.583-.42-.061-.192-.09-.389-.135-.567-.046-.181-.105-.494-.166-.57-1.918-.222-2.95-.642-3.189-1.226-.031-.063-.052-.15-.055-.225-.015-.243.165-.465.42-.509 3.264-.54 4.73-3.879 4.791-4.02l.016-.029c.18-.345.224-.645.119-.869-.195-.434-.884-.658-1.332-.809-.121-.029-.24-.074-.346-.119-1.107-.435-1.257-.93-1.197-1.273.09-.479.674-.793 1.168-.793.146 0 .27.029.383.074.42.194.789.3 1.104.3.234 0 .384-.06.465-.105l-.046-.569c-.098-1.626-.225-3.651.307-4.837C7.392 1.077 10.739.807 11.727.807l.419-.015h.06z"},"messenger":{"bg":"linear-gradient(200deg,#ff6968,#a334fa 50%,#0695ff)","fg":"#fff","d":"M12 0C5.24 0 0 4.952 0 11.64c0 3.499 1.434 6.521 3.769 8.61a.96.96 0 0 1 .323.683l.065 2.135a.96.96 0 0 0 1.347.85l2.381-1.053a.96.96 0 0 1 .641-.046A13 13 0 0 0 12 23.28c6.76 0 12-4.952 12-11.64S18.76 0 12 0m6.806 7.44c.522-.03.971.567.63 1.094l-4.178 6.457a.707.707 0 0 1-.977.208l-3.87-2.504a.44.44 0 0 0-.49.007l-4.363 3.01c-.637.438-1.415-.317-.995-.966l4.179-6.457a.706.706 0 0 1 .977-.21l3.87 2.505c.15.097.344.094.491-.007l4.362-3.008a.7.7 0 0 1 .364-.13"},"dropbox":{"bg":"#fff","fg":"#0061FF","d":"M6 1.807L0 5.629l6 3.822 6.001-3.822L6 1.807zM18 1.807l-6 3.822 6 3.822 6-3.822-6-3.822zM0 13.274l6 3.822 6.001-3.822L6 9.452l-6 3.822zM18 9.452l-6 3.822 6 3.822 6-3.822-6-3.822zM6 18.371l6.001 3.822 6-3.822-6-3.822L6 18.371z"},"pinterest":{"bg":"#fff","fg":"#BD081C","d":"M12.017 0C5.396 0 .029 5.367.029 11.987c0 5.079 3.158 9.417 7.618 11.162-.105-.949-.199-2.403.041-3.439.219-.937 1.406-5.957 1.406-5.957s-.359-.72-.359-1.781c0-1.663.967-2.911 2.168-2.911 1.024 0 1.518.769 1.518 1.688 0 1.029-.653 2.567-.992 3.992-.285 1.193.6 2.165 1.775 2.165 2.128 0 3.768-2.245 3.768-5.487 0-2.861-2.063-4.869-5.008-4.869-3.41 0-5.409 2.562-5.409 5.199 0 1.033.394 2.143.889 2.741.099.12.112.225.085.345-.09.375-.293 1.199-.334 1.363-.053.225-.172.271-.401.165-1.495-.69-2.433-2.878-2.433-4.646 0-3.776 2.748-7.252 7.92-7.252 4.158 0 7.392 2.967 7.392 6.923 0 4.135-2.607 7.462-6.233 7.462-1.214 0-2.354-.629-2.758-1.379l-.749 2.848c-.269 1.045-1.004 2.352-1.498 3.146 1.123.345 2.306.535 3.55.535 6.607 0 11.985-5.365 11.985-11.987C23.97 5.39 18.592.026 11.985.026L12.017 0z"}};
const ROWS = [ // du fond vers l'avant ; G = logo Grwoth
  ['gmail', 'steam', 'x', 'reddit', 'powerpoint', 'github', 'tiktok', 'zoom', 'messenger', 'snapchat', 'dropbox'],
  ['youtube', 'vscode', 'instagram', 'claude', 'telegram', 'cursor', 'netflix', 'twitch', 'notioncal'],
  ['chrome', 'discord', 'spotify', 'G', 'whatsapp', 'chatgpt', 'notion'],
];
const stage = document.getElementById('stage');
const arena = document.getElementById('arena');
const rows = [ // [nombre de tuiles, hauteur (fraction), profondeur]
  [11, 0.06, -620],
  [9, 0.2, -310],
  [7, 0.38, 0],
];
const tiles = [];
rows.forEach(([n], r) => {
  for (let i = 0; i < n; i++) {
    const id = ROWS[r][i];
    const t = document.createElement('div');
    if (id === 'G') {
      t.className = 'tile hero-tile';
      t.innerHTML = '<img src="g-white.png" alt="">';
    } else if (BRANDS[id]) {
      const br = BRANDS[id];
      t.className = 'tile';
      t.style.setProperty('--bg-t', br.bg);
      t.innerHTML = `<svg viewBox="0 0 24 24"><path fill="${br.fg}" d="${br.d}"/></svg>`;
    } else {
      t.className = 'tile png';
      t.innerHTML = `<img src="icons/${id}.png?v=1797099066" alt="">`;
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

// ---------- FAQ : ouverture et fermeture en douceur ----------
const FAQ_MS = 700;
const FAQ_EASE = 'cubic-bezier(0.45, 0, 0.2, 1)';
for (const det of document.querySelectorAll('.faq details')) {
  const sum = det.querySelector('summary');
  const body = det.querySelector('p');
  let anim = null;
  sum.addEventListener('click', (e) => {
    e.preventDefault();
    if (reduce) { det.open = !det.open; return; }
    const start = det.offsetHeight;
    if (anim) anim.cancel();
    const opening = !det.open || det.classList.contains('closing');
    det.classList.remove('closing');
    if (opening) {
      det.open = true;
      const end = sum.offsetHeight + body.offsetHeight + parseFloat(getComputedStyle(body).marginBottom);
      det.style.overflow = 'hidden';
      body.animate([{ opacity: 0, transform: 'translateY(-6px)' }, { opacity: 1, transform: 'none' }], { duration: FAQ_MS, easing: FAQ_EASE });
      anim = det.animate({ height: [`${start}px`, `${end}px`] }, { duration: FAQ_MS, easing: FAQ_EASE });
    } else {
      det.classList.add('closing');
      det.style.overflow = 'hidden';
      body.animate([{ opacity: 1 }, { opacity: 0 }], { duration: FAQ_MS * 0.6, easing: 'ease', fill: 'forwards' });
      anim = det.animate({ height: [`${start}px`, `${sum.offsetHeight}px`] }, { duration: FAQ_MS, easing: FAQ_EASE });
    }
    anim.onfinish = () => {
      if (det.classList.contains('closing')) { det.open = false; det.classList.remove('closing'); for (const a of body.getAnimations()) a.cancel(); }
      det.style.overflow = '';
      anim = null;
    };
  });
}

// ---------- Avis : envoyés sans compte au petit serveur grwoth-avis (Netlify), affichés tout de suite ----------
(() => {
  const API = 'https://grwoth-avis.netlify.app/api/reviews';
  const grid = document.getElementById('rev-grid');
  const empty = document.getElementById('rev-empty');
  const sum = document.getElementById('rev-sum');
  const form = document.getElementById('rev-form');
  const msg = document.getElementById('rev-msg');
  const sendBtn = form.querySelector('button[type="submit"]');
  const opened = Date.now();
  const fr = () => document.documentElement.lang === 'fr';
  const starsHtml = (n) => '<span class="stars">' + '★'.repeat(n) + '<span class="off">' + '★'.repeat(5 - n) + '</span></span>';
  let reviews = [];
  window.renderReviews = () => {
    for (const c of grid.querySelectorAll('.rev-card')) c.remove();
    empty.hidden = reviews.length > 0;
    sum.hidden = !reviews.length;
    if (!reviews.length) return;
    const avg = reviews.reduce((a, r) => a + r.rating, 0) / reviews.length;
    sum.innerHTML = '<b>' + avg.toFixed(1).replace('.', fr() ? ',' : '.') + '</b>' + starsHtml(Math.round(avg)) +
      '<span>' + reviews.length + ' ' + (fr() ? 'avis' : reviews.length > 1 ? 'reviews' : 'review') + '</span>';
    for (const r of reviews) {
      const card = document.createElement('article');
      card.className = 'rev-card';
      card.innerHTML = starsHtml(r.rating);
      const p = document.createElement('p');
      p.textContent = r.text;
      const who = document.createElement('div');
      who.className = 'rev-who';
      const av = document.createElement('i');
      av.textContent = (r.name[0] || '?').toUpperCase();
      const nm = document.createElement('b');
      nm.textContent = r.name;
      const dt = document.createElement('span');
      dt.textContent = '· ' + new Date(r.date).toLocaleDateString(fr() ? 'fr-FR' : 'en-US', { month: 'short', year: 'numeric' });
      who.append(av, nm, dt);
      card.append(p, who);
      grid.append(card);
    }
  };
  fetch(API).then((r) => (r.ok ? r.json() : [])).then((list) => { reviews = Array.isArray(list) ? list : []; window.renderReviews(); }).catch(() => {});

  let rating = 0;
  const stars = [...form.querySelectorAll('.stars-in button')];
  const paint = (n) => stars.forEach((s, i) => s.classList.toggle('on', i < n));
  stars.forEach((s) => {
    s.addEventListener('click', () => { rating = Number(s.dataset.v); paint(rating); });
    s.addEventListener('mouseenter', () => paint(Number(s.dataset.v)));
  });
  form.querySelector('.stars-in').addEventListener('mouseleave', () => paint(rating));
  const say = (cls, en, frTxt) => { msg.className = 'rev-note ' + cls; msg.textContent = fr() ? frTxt : en; };
  const ERR = {
    links: ['Links are not allowed in reviews.', 'Les liens ne sont pas autorisés dans les avis.'],
    wait: ['You just posted a review. Try again in a minute.', 'Tu viens de publier un avis. Réessaie dans une minute.'],
    text: ['Write a few words.', 'Écris quelques mots.'],
  };
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const nameEl = document.getElementById('rev-name');
    const textEl = document.getElementById('rev-text');
    const text = textEl.value.trim();
    const bad = !rating ? form.querySelector('.stars-in') : text.length < 3 ? textEl : null;
    if (bad) { bad.classList.remove('shake'); void bad.offsetWidth; bad.classList.add('shake'); return; }
    sendBtn.disabled = true;
    say('', 'Sending…', 'Envoi…');
    try {
      const r = await fetch(API, {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ rating, name: nameEl.value.trim(), text, lang: fr() ? 'fr' : 'en', website: form.website.value, elapsed: Date.now() - opened }),
      });
      const j = await r.json().catch(() => ({}));
      if (!r.ok) { const m = ERR[j.error] || ['Something went wrong. Try again.', 'Un problème est survenu. Réessaie.']; say('err', m[0], m[1]); return; }
      if (j.review) { reviews.unshift(j.review); window.renderReviews(); }
      form.reset(); rating = 0; paint(0);
      say('ok', 'Thanks! Your review is live.', 'Merci ! Ton avis est en ligne.');
    } catch { say('err', 'Connection problem. Try again.', 'Problème de connexion. Réessaie.'); }
    finally { sendBtn.disabled = false; }
  });
})();
