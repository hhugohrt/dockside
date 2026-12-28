// Génère le site statique multilingue : node src/build.js
// Pages : / (en), /fr/, /es/, /it/, /de/, /zh/, /ru/, /pl/, /tr/ + un guide par langue, sitemap.xml, robots.txt, 404.html
const fs = require('fs');
const path = require('path');
const { eachKey, eachPh } = require('./html.js');

const ROOT = path.join(__dirname, '..');
const SITE = 'https://grwoth.io';
let DOWNLOAD_URL;
const API = 'https://grwoth-avis.netlify.app/api/reviews';
const INDEXNOW_KEY = 'b7e3f1c94a2d4e8f9c0a6d5e2f1b3c47';
const TODAY = new Date().toISOString().slice(0, 10);

const LANGS = ['en', 'fr', 'es', 'it', 'de', 'zh', 'ru', 'pl', 'tr'];
const HREFLANG = { en: 'en', fr: 'fr', es: 'es', it: 'it', de: 'de', zh: 'zh-Hans', ru: 'ru', pl: 'pl', tr: 'tr' };
const OG_LOCALE = { en: 'en_US', fr: 'fr_FR', es: 'es_ES', it: 'it_IT', de: 'de_DE', zh: 'zh_CN', ru: 'ru_RU', pl: 'pl_PL', tr: 'tr_TR' };
const NAMES = { en: 'English', fr: 'Français', es: 'Español', it: 'Italiano', de: 'Deutsch', zh: '中文', ru: 'Русский', pl: 'Polski', tr: 'Türkçe' };
const home = (l) => (l === 'en' ? '/' : `/${l}/`);

// Titres et descriptions pour Google, par langue
const META = {
  en: { title: 'Grwoth Interface – Free Dock & Widgets for Windows 11/10', desc: 'Replace the Windows taskbar with a fluid dock, place widgets anywhere on your desktop and get a live top island for music and volume. Free for Windows 10 and 11.', og: 'Your Windows desktop, finally beautiful.' },
  fr: { title: 'Grwoth Interface – Dock et widgets gratuits pour Windows 11/10', desc: 'Remplace la barre des tâches Windows par un dock fluide, pose des widgets où tu veux sur ton bureau et pilote ta musique depuis une île animée. Gratuit, Windows 10 et 11.', og: 'Ton bureau Windows, enfin beau.' },
  es: { title: 'Grwoth Interface – Dock y widgets gratis para Windows 11/10', desc: 'Sustituye la barra de tareas de Windows por un dock fluido, coloca widgets en tu escritorio y controla tu música desde una isla animada. Gratis para Windows 10 y 11.', og: 'Tu escritorio de Windows, por fin bonito.' },
  it: { title: 'Grwoth Interface – Dock e widget gratis per Windows 11/10', desc: "Sostituisci la barra delle applicazioni di Windows con un dock fluido, metti widget dove vuoi sul desktop e controlla la musica da un'isola animata. Gratis per Windows 10 e 11.", og: 'Il tuo desktop Windows, finalmente bello.' },
  de: { title: 'Grwoth Interface – Gratis Dock & Widgets für Windows 11/10', desc: 'Ersetze die Windows-Taskleiste durch ein flüssiges Dock, platziere Widgets frei auf dem Desktop und steuere Musik über eine lebendige Insel. Kostenlos für Windows 10 und 11.', og: 'Dein Windows-Desktop, endlich schön.' },
  zh: { title: 'Grwoth Interface – 免费的 Windows 11/10 程序坞与桌面小组件', desc: '用流畅的程序坞替换 Windows 任务栏，在桌面任意位置放置小组件，并在顶部岛控制音乐和音量。免费支持 Windows 10 和 11。', og: '你的 Windows 桌面，终于好看了。' },
  ru: { title: 'Grwoth Interface – бесплатный док и виджеты для Windows 11/10', desc: 'Замени панель задач Windows плавным доком, поставь виджеты где угодно и управляй музыкой с живого острова вверху экрана. Бесплатно для Windows 10 и 11.', og: 'Твой рабочий стол Windows, наконец красивый.' },
  pl: { title: 'Grwoth Interface – darmowy dock i widżety dla Windows 11/10', desc: 'Zastąp pasek zadań Windows płynnym dockiem, ustaw widżety gdzie chcesz na pulpicie i steruj muzyką z żywej wyspy. Za darmo dla Windows 10 i 11.', og: 'Twój pulpit Windows, wreszcie piękny.' },
  tr: { title: 'Grwoth Interface – Windows 11/10 için ücretsiz dock ve widget’lar', desc: 'Windows görev çubuğunu akıcı bir dock ile değiştir, widget’ları masaüstünde istediğin yere koy ve müziğini canlı bir adadan yönet. Windows 10 ve 11 için ücretsiz.', og: 'Windows masaüstün, sonunda güzel.' },
};

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
const strip = (s) => String(s).replace(/<[^>]+>/g, '').replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim();

// Version et taille de l'app
let VER = '1.7.1', MB = 124;
try { VER = process.env.SITE_VER || require(path.join(ROOT, '..', 'mac-dock', 'package.json')).version; } catch {}
// Depuis la 1.7.49, l'app publiée est la version native (grwoth-native) : sa version et son fichier priment
try { const m = /^version = "(\d+\.\d+\.\d+)"/m.exec(fs.readFileSync(path.join(ROOT, '..', 'grwoth-native', 'Cargo.toml'), 'utf8')); if (m && !process.env.SITE_VER) VER = m[1]; } catch {} // SITE_VER : garder la version publiée quand une nouvelle n'est pas encore sortie
try {
  const f = path.join(ROOT, '..', 'mac-dock', 'dist', `Grwoth-Interface-Setup-${VER}.exe`);
  MB = Math.round(fs.statSync(f).size / 1048576);
} catch {}
try { MB = Math.max(1, Math.round(fs.statSync(path.join(ROOT, '..', 'grwoth-native', 'release-' + VER, 'Grwoth-Interface-Setup.exe')).size / 1048576)); } catch {}

// Depuis la 1.7.73 : le paquet de Windows Installer. « Setup.exe » ne sert plus qu'aux anciennes versions qui se mettent à jour
const FILE = VER.split('.').reduce((a, n) => a * 1000 + +n, 0) >= 1007073 ? 'Grwoth-Interface.msi' : 'Grwoth-Interface-Setup.exe';
// Lien vers CETTE version, pas vers « latest » : voir src/secours.js
DOWNLOAD_URL = `https://github.com/hhugohrt/dockside/releases/download/v${VER}/${FILE}`;
try { MB = Math.max(1, Math.round(fs.statSync(path.join(ROOT, '..', 'grwoth-native', 'release-' + VER, FILE)).size / 1048576)); } catch {}

const DICT = { en: {} };
for (const l of LANGS.slice(1)) DICT[l] = require(`./i18n/${l}.js`);
// Langues de l'app : neuf depuis la 1.7.87. Tant que la version proposée est plus ancienne, le site dit la vérité
const NINE = VER.split('.').reduce((a, n) => a * 1000 + +n, 0) >= 1007087;
const SIX = require('./six-langues.js');
const GUIDES = require('./guides.js');
const AVIS = require('./avis.js');
const SEC = require('./securite.js');
const LEGAL = require('./legal.js');
const PHONE = require('./telephone.js');
const BACKUP = require('./secours.js');
const template = fs.readFileSync(path.join(__dirname, 'template.html'), 'utf8');
// Mesure d'audience sans cookie, pour les pages sans main.js
const TRACK = `(function(){var T='https://grwoth-avis.netlify.app/api/track',L=(document.documentElement.lang||'en').slice(0,2),q=new URLSearchParams(location.search),V=(q.get('via')||'').toLowerCase().replace(/[^a-z0-9-]/g,'').slice(0,24);function s(t){try{var b=JSON.stringify({t:t,p:location.pathname,l:L,r:document.referrer,s:q.get('ref')||q.get('utm_source')||V&&'lien '+V||'',a:V||undefined});if(!(navigator.sendBeacon&&navigator.sendBeacon(T,new Blob([b],{type:'text/plain'}))))fetch(T,{method:'POST',body:b,keepalive:true,mode:'no-cors'})}catch(e){}}if(!/^(localhost|127\\.)/.test(location.hostname)){s('view');document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('[data-dl]');if(a)s('dl')},true)}if(V)document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('a[href]');if(a&&a.origin===location.origin&&!a.download&&a.search.indexOf('via=')<0){var u=new URL(a.href);u.searchParams.set('via',V);a.href=u.href}},true)})();`;
const V = Math.floor(Date.now() / 1000);

// Valeurs EN tirées du modèle (pour la FAQ en données structurées)
const EN = {};
eachKey(template, 'data-i18n', (k, v) => { EN[k] = v.trim(); });
const tr = (l, k) => (l === 'en' ? EN[k] : DICT[l][k] ?? EN[k]);

function fill(s, l) {
  return BACKUP.apply(PHONE.apply(s, l, SITE + home(l)), l, VER, FILE, SEC.T[l].slug).replace(/\{\{HOME\}\}/g, home(l)).replace(/\{\{GUIDE\}\}/g, '/' + GUIDES[l].slug)
    .replace(/Grwoth-Interface-Setup\.exe(?=<\/code>\s*(<b>|\.|。))/g, FILE).replace(/\{\{SECURITY\}\}/g, '/' + SEC.T[l].slug).replace(/\{\{SECNAME\}\}/g, SEC.T[l].kicker)
    .replace(/\{\{LEGAL\}\}/g, Object.keys(LEGAL.P).map((k) => `<a href="${LEGAL.href(k, l)}">${LEGAL.NAMES[k][l]}</a>`).join('\n    '))
    .replace(/\{\{VER\}\}/g, VER).replace(/\{\{MB\}\}/g, MB).replace(/\{\{LANG\}\}/g, HREFLANG[l]);
}

function langMenu(l, hrefOf, langs = LANGS) {
  const items = langs.map((x) => `<a href="${hrefOf(x)}" hreflang="${HREFLANG[x]}" lang="${HREFLANG[x]}" data-setlang="${x}"${x === l ? ' aria-current="true"' : ''}>${NAMES[x]}</a>`).join('');
  return `<details class="lang-menu"><summary aria-label="Language">${l === 'zh' ? '中文' : l.toUpperCase()}<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg></summary><div class="lang-list">${items}</div></details>`;
}
function langLinks(l, hrefOf, langs = LANGS) {
  return `<nav class="foot-langs" aria-label="Languages">${langs.map((x) => `<a href="${hrefOf(x)}" hreflang="${HREFLANG[x]}" lang="${HREFLANG[x]}" data-setlang="${x}"${x === l ? ' aria-current="true"' : ''}>${NAMES[x]}</a>`).join('')}</nav>`;
}

function head(l, { title, desc, url, alt, type, ld, ogTitle, img = l, langs = LANGS }) {
  const alts = langs.map((x) => `<link rel="alternate" hreflang="${HREFLANG[x]}" href="${SITE}${alt(x)}">`).join('\n');
  return `<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<meta name="robots" content="index, follow, max-image-preview:large">
<link rel="canonical" href="${SITE}${url}">
${alts}
<link rel="alternate" hreflang="x-default" href="${SITE}${alt('en')}">
<link rel="icon" href="/favicon.png">
<meta name="theme-color" content="#0a0a0c">
${PHONE.HEAD}
<meta property="og:type" content="${type}">
<meta property="og:site_name" content="Grwoth Interface">
<meta property="og:url" content="${SITE}${url}">
<meta property="og:title" content="${esc(ogTitle || title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:image" content="${SITE}/og/${img}.png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:locale" content="${OG_LOCALE[l]}">
${langs.filter((x) => x !== l).map((x) => `<meta property="og:locale:alternate" content="${OG_LOCALE[x]}">`).join('\n')}
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${esc(ogTitle || title)}">
<meta name="twitter:description" content="${esc(desc)}">
<meta name="twitter:image" content="${SITE}/og/${img}.png">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Inter:opsz,wght@14..32,400..700&family=Instrument+Serif:ital@0;1${l === 'ru' ? '&family=Playfair+Display:ital@1' : ''}&display=swap" rel="stylesheet">
<link rel="stylesheet" href="/style.css?v=${V}">
<script type="application/ld+json">${JSON.stringify(ld).replace(/</g, '\\u003c')}</script>`;
}

function homeLd(l, reviews) {
  const url = SITE + home(l);
  const app = {
    '@type': 'SoftwareApplication', '@id': SITE + '/#app', name: 'Grwoth Interface', url,
    description: META[l].desc, applicationCategory: 'DesktopEnhancementApplication', applicationSubCategory: 'Dock, desktop widgets',
    operatingSystem: 'Windows 10, Windows 11', softwareVersion: VER, fileSize: MB + ' MB', downloadUrl: DOWNLOAD_URL,
    installUrl: DOWNLOAD_URL, image: `${SITE}/og/${l}.png`, screenshot: `${SITE}/og/${l}.png`, inLanguage: LANGS.map((x) => HREFLANG[x]),
    isAccessibleForFree: true, offers: { '@type': 'Offer', price: '0', priceCurrency: 'EUR', availability: 'https://schema.org/InStock' },
    publisher: { '@id': SITE + '/#org' },
  };
  if (reviews.length) {
    const avg = reviews.reduce((a, r) => a + r.rating, 0) / reviews.length;
    app.aggregateRating = { '@type': 'AggregateRating', ratingValue: avg.toFixed(1), ratingCount: reviews.length, bestRating: 5, worstRating: 1 };
    app.review = reviews.slice(0, 10).map((r) => ({ '@type': 'Review', author: { '@type': 'Person', name: r.name || 'Anonymous' }, datePublished: String(r.date).slice(0, 10), reviewBody: r.text, reviewRating: { '@type': 'Rating', ratingValue: r.rating, bestRating: 5, worstRating: 1 } }));
  }
  const faq = [];
  for (const i of [1, 2, 3, 12, 4, 5, 7, 8, 9, 10, 11, 6]) faq.push({ '@type': 'Question', name: strip(tr(l, 'q' + i)), acceptedAnswer: { '@type': 'Answer', text: strip(fill(tr(l, 'a' + i), l)) } });
  return { '@context': 'https://schema.org', '@graph': [
    { '@type': 'Organization', '@id': SITE + '/#org', name: 'Grwoth', url: SITE + '/', logo: SITE + '/g-white.png', email: 'hello@grwoth.io' },
    { '@type': 'WebSite', '@id': SITE + '/#site', name: 'Grwoth Interface', url: SITE + '/', inLanguage: HREFLANG[l], publisher: { '@id': SITE + '/#org' } },
    { '@type': 'WebPage', '@id': url + '#page', url, name: META[l].title, description: META[l].desc, inLanguage: HREFLANG[l], isPartOf: { '@id': SITE + '/#site' }, about: { '@id': SITE + '/#app' } },
    app,
    { '@type': 'FAQPage', '@id': url + '#faq', inLanguage: HREFLANG[l], mainEntity: faq },
  ] };
}

function translate(html, l) {
  if (!NINE) html = eachKey(html, 'data-i18n', (k, v) => SIX[l][k] ?? v);
  if (l !== 'en') {
    html = eachKey(html, 'data-i18n', (k) => (NINE ? undefined : SIX[l][k]) ?? DICT[l][k]);
    html = eachPh(html, (k) => DICT[l][k]);
  }
  return html;
}

function write(rel, html) {
  const f = path.join(ROOT, rel);
  fs.mkdirSync(path.dirname(f), { recursive: true });
  fs.writeFileSync(f, html);
}

// Bureaux des utilisateurs : [largeur, hauteur] de desks/N.webp (grande) ; desks/N-s.webp fait 1000 px de large
const DESKS = [[1919, 1079], [1918, 1198], [1916, 1074], [1919, 1072], [1920, 1080], [1918, 1078], [1919, 1079], [1920, 1080], [1365, 767], [1920, 1080], [1919, 1079]];
const DESK_ALT = { en: 'Windows desktop customized with Grwoth Interface, example', fr: 'Bureau Windows personnalisé avec Grwoth Interface, exemple', es: 'Escritorio de Windows personalizado con Grwoth Interface, ejemplo', it: 'Desktop Windows personalizzato con Grwoth Interface, esempio', de: 'Mit Grwoth Interface angepasster Windows-Desktop, Beispiel', zh: '用 Grwoth Interface 定制的 Windows 桌面，示例', ru: 'Рабочий стол Windows с Grwoth Interface, пример', pl: 'Pulpit Windows dostosowany z Grwoth Interface, przykład', tr: 'Grwoth Interface ile özelleştirilmiş Windows masaüstü, örnek' };
const desks = (l) => DESKS.map(([w, h], i) => `<button type="button" class="desk" style="aspect-ratio:${w}/${h}"><img src="/desks/${i + 1}-s.webp" srcset="/desks/${i + 1}-s.webp 1000w, /desks/${i + 1}.webp ${w}w" sizes="(max-width: 900px) 86vw, 900px" width="${w}" height="${h}" loading="lazy" decoding="async" draggable="false" alt="${DESK_ALT[l]} ${i + 1}"></button>`).join('');

// Écran de veille : vraies captures de l'app (morceaux et paroles inventés), une série par langue, dans veille/
const VEILLE_ALT = { en: 'Grwoth Interface screensaver with music', fr: "Écran de veille de Grwoth Interface avec la musique", es: 'Salvapantallas de Grwoth Interface con música', it: 'Salvaschermo di Grwoth Interface con la musica', de: 'Bildschirmschoner von Grwoth Interface mit Musik', zh: 'Grwoth Interface 音乐屏保', ru: 'Заставка Grwoth Interface с музыкой', pl: 'Wygaszacz ekranu Grwoth Interface z muzyką', tr: 'Müzikli Grwoth Interface ekran koruyucusu' };
const VEILLE_LYR = { en: 'Lyrics', fr: 'Paroles', es: 'Letra', it: 'Testo', de: 'Songtext', zh: '歌词', ru: 'Текст', pl: 'Tekst', tr: 'Sözler' };
// Pas de captures en russe, polonais et turc : la version proposée n'affiche pas encore ces langues
const VEILLE_IMG = { ru: 'en', pl: 'en', tr: 'en' };
const veille = (l) => {
  const img = (m) => {
    const f = '/veille/silhouette-' + m + '-' + (VEILLE_IMG[l] || l), set = f + '-s.webp 1100w, ' + f + '.webp 1920w', words = m === 'paroles';
    // Celle des paroles ne se charge qu'en approchant (main.js)
    return '<img' + (words ? ' data-src="' + f + '-s.webp" data-set="' + set + '" aria-hidden="true"' : ' class="on" src="' + f + '-s.webp" srcset="' + set + '" loading="lazy"') + ' data-k="' + m + '" sizes="(max-width: 1160px) 100vw, 1120px" width="1920" height="1080" decoding="async" draggable="false" alt="' + VEILLE_ALT[l] + (words ? ' – ' + VEILLE_LYR[l] : '') + '">';
  };
  return '<div class="vl-screen" id="vl">' + img('musique') + img('paroles') + '</div><div class="vl-bar"><button type="button" class="vl-lyr" id="vl-lyr" aria-pressed="false">' + VEILLE_LYR[l] + '</button></div>';
};

function page(l, reviews) {
  let h = translate(template, l);
  h = h.replace('<!--HEAD-->', head(l, { title: META[l].title, desc: META[l].desc, url: home(l), alt: home, type: 'website', ld: homeLd(l, reviews), ogTitle: META[l].og }));
  h = h.replace('<!--LANGMENU-->', langMenu(l, home)).replace('<!--LANGLINKS-->', langLinks(l, home));
  // Bandeau du haut : initiales des derniers utilisateurs qui ont laissé un avis (vrais utilisateurs)
  const GRAD = ['#ff9f0a,#ff375f', '#0a84ff,#5e5ce6', '#30d158,#0a84ff'];
  const faces = reviews.filter((r) => r.name && r.name.trim()).slice(0, 2).map((r, i) => '<b style="background:linear-gradient(135deg,' + GRAD[i % 3] + ')">' + [...r.name.trim()][0].toUpperCase().replace(/[<>&"]/g, '') + '</b>').join('');
  h = h.replace('<!--FACES-->', faces).replace('<!--DESKS-->', desks(l)).replace('<!--VEILLE-->', () => veille(l)).replace('<!--ENVOI-->', () => require('./envoi').html(l)).replace('<!--ESSAI-->', () => require('./essai').html(l)).replace('<!--AVANT-->', () => require('./avant').html(l)).replace(/<!--VIS:(\w+)-->/g, (m, k) => require('./fonctions')[k](l)).replace('<!--PHTIP-->', () => PHONE.tip(l));
  h = h.replace(/href="#" data-dl/g, `href="${DOWNLOAD_URL}" data-dl`);
  h = h.replace(/\?v=\d+/g, '?v=' + V);
  return fill(h, l);
}

function guidePage(l) {
  const g = GUIDES[l];
  const url = '/' + g.slug;
  const gHref = (x) => '/' + GUIDES[x].slug;
  const tpl = translate(template, l);
  const header = tpl.slice(tpl.indexOf('<header'), tpl.indexOf('</header>') + 9).replace('<!--LANGMENU-->', langMenu(l, gHref));
  const footer = tpl.slice(tpl.indexOf('<footer'), tpl.indexOf('</footer>') + 9).replace('<!--LANGLINKS-->', langLinks(l, gHref));
  const ld = { '@context': 'https://schema.org', '@graph': [
    { '@type': 'Article', '@id': SITE + url + '#article', headline: g.title, description: g.desc, inLanguage: HREFLANG[l], datePublished: '2026-12-12', dateModified: TODAY,
      mainEntityOfPage: SITE + url, image: `${SITE}/og/${l}.png`, author: { '@type': 'Organization', name: 'Grwoth', url: SITE + '/' }, publisher: { '@type': 'Organization', name: 'Grwoth', logo: { '@type': 'ImageObject', url: SITE + '/g-white.png' } },
      about: { '@type': 'SoftwareApplication', name: 'Grwoth Interface', operatingSystem: 'Windows 10, Windows 11', applicationCategory: 'DesktopEnhancementApplication', offers: { '@type': 'Offer', price: '0', priceCurrency: 'EUR' } } },
    { '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Grwoth Interface', item: SITE + home(l) },
      { '@type': 'ListItem', position: 2, name: g.title, item: SITE + url } ] },
  ] };
  const date = new Date(TODAY).toLocaleDateString({ en: 'en-US', fr: 'fr-FR', es: 'es-ES', it: 'it-IT', de: 'de-DE', zh: 'zh-CN', ru: 'ru-RU', pl: 'pl-PL', tr: 'tr-TR' }[l], { day: 'numeric', month: 'long', year: 'numeric' });
  const html = `<!DOCTYPE html>
<html lang="${HREFLANG[l]}">
<head>
${head(l, { title: g.title, desc: g.desc, url, alt: gHref, type: 'article', ld })}
</head>
<body class="guide-page">
${header}
<main id="top">
  <article class="article">
    <nav class="crumbs" aria-label="Breadcrumb"><a href="${home(l)}">Grwoth Interface</a><span>›</span><span>${esc(g.kicker)}</span></nav>
    <p class="kicker">${g.kicker}</p>
    <h1>${g.h1}</h1>
    <p class="article-lead">${g.lead}</p>
    <p class="article-meta">${g.updated} ${date} · ${g.read}</p>
    ${g.body}
    <div class="article-cta">
      <a class="store" href="${DOWNLOAD_URL}" data-dl>
        <svg class="win" viewBox="0 0 24 24" aria-hidden="true"><path d="M2 2h9.5v9.5H2zM12.5 2H22v9.5h-9.5zM2 12.5h9.5V22H2zM12.5 12.5H22V22h-9.5z"/></svg>
        <span class="store-txt"><small>${tr(l, 'store.small')}</small><b>Windows</b></span>
      </a>
      <p>${g.cta} · ${fill(tr(l, 'hero.meta'), l)}</p>
      <a class="back" href="${home(l)}">← ${g.back}</a>
    </div>
  </article>
</main>
${footer}
<script>
${TRACK}
for (const a of document.querySelectorAll('[data-setlang]')) a.addEventListener('click', () => { try { localStorage.setItem('lang', a.dataset.setlang); } catch (e) {} });
const m = document.querySelector('.lang-menu'); document.addEventListener('click', (e) => { if (m && !m.contains(e.target)) m.open = false; });
</script>
</body>
</html>
`;
  return fill(html, l);
}

function avisPage(l, reviews) {
  const a = AVIS.T[l];
  const url = '/' + a.slug;
  const aHref = (x) => '/' + AVIS.T[x].slug;
  const tpl = translate(template, l);
  const cut = (x) => tpl.slice(tpl.indexOf('<' + x), tpl.indexOf('</' + x + '>') + x.length + 3);
  const store = `<a class="store" href="${DOWNLOAD_URL}" data-dl>
      <svg class="win" viewBox="0 0 24 24" aria-hidden="true"><path d="M2 2h9.5v9.5H2zM12.5 2H22v9.5h-9.5zM2 12.5h9.5V22H2zM12.5 12.5H22V22h-9.5z"/></svg>
      <span class="store-txt"><small>${tr(l, 'store.small')}</small><b>Windows</b></span>
    </a>`;
  const ld = { '@context': 'https://schema.org', '@graph': [
    { '@type': 'WebPage', '@id': SITE + url + '#page', url: SITE + url, name: a.title, description: a.desc, inLanguage: HREFLANG[l], about: { '@id': SITE + '/#app' } },
    { '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Grwoth Interface', item: SITE + home(l) },
      { '@type': 'ListItem', position: 2, name: strip(tr(l, 'nav.reviews')), item: SITE + url } ] },
  ] };
  const html = `<!DOCTYPE html>
<html lang="${HREFLANG[l]}">
<head>
${head(l, { title: a.title, desc: a.desc, url, alt: aHref, type: 'website', ld, ogTitle: a.og, img: 'avis-' + l })}
</head>
<body class="guide-page">
${cut('header').replace('<!--LANGMENU-->', langMenu(l, aHref)).replace(/href="#" data-dl/g, `href="${DOWNLOAD_URL}" data-dl`)}
${AVIS.main(l, reviews, { store, home: home(l) })}
${cut('footer').replace('<!--LANGLINKS-->', langLinks(l, aHref))}
<script>
${TRACK}
for (const a of document.querySelectorAll('[data-setlang]')) a.addEventListener('click', () => { try { localStorage.setItem('lang', a.dataset.setlang); } catch (e) {} });
const m = document.querySelector('.lang-menu'); document.addEventListener('click', (e) => { if (m && !m.contains(e.target)) m.open = false; });
</script>
<script src="/avis.js?v=${V}"></script>
</body>
</html>
`;
  return fill(html, l);
}

/** Pages Sécurité, Confidentialité, Conditions, Licences : même mise en page que le guide, sans bouton de téléchargement (ce n'est pas une pub) */
function textPage(l, s, sHref, body, langs = LANGS) {
  const url = '/' + s.slug;
  const tpl = translate(template, l);
  const cut = (x) => tpl.slice(tpl.indexOf('<' + x), tpl.indexOf('</' + x + '>') + x.length + 3);
  const ld = { '@context': 'https://schema.org', '@graph': [{ '@type': 'WebPage', '@id': SITE + url + '#page', url: SITE + url, name: s.title, description: s.desc, inLanguage: HREFLANG[l], dateModified: TODAY, about: { '@id': SITE + '/#app' } }] };
  const date = new Date(TODAY).toLocaleDateString({ en: 'en-US', fr: 'fr-FR', es: 'es-ES', it: 'it-IT', de: 'de-DE', zh: 'zh-CN', ru: 'ru-RU', pl: 'pl-PL', tr: 'tr-TR' }[l], { day: 'numeric', month: 'long', year: 'numeric' });
  return fill(`<!DOCTYPE html>
<html lang="${HREFLANG[l]}">
<head>
${head(l, { title: s.title, desc: s.desc, url, alt: sHref, type: 'website', ld, langs })}
</head>
<body class="guide-page">
${cut('header').replace('<!--LANGMENU-->', langMenu(l, sHref, langs)).replace(/href="#" data-dl/g, `href="${DOWNLOAD_URL}" data-dl`)}
<main id="top">
  <article class="article">
    <p class="kicker">${s.kicker}</p>
    <h1>${s.h1}</h1>
    <p class="article-lead">${s.lead}</p>
    <p class="article-meta">${s.updated} ${date}</p>
    ${body}
    <p><a class="back" href="${home(l)}">← ${s.back}</a></p>
  </article>
</main>
${cut('footer').replace('<!--LANGLINKS-->', langLinks(l, sHref, langs))}
<script>
${TRACK}
for (const a of document.querySelectorAll('[data-setlang]')) a.addEventListener('click', () => { try { localStorage.setItem('lang', a.dataset.setlang); } catch (e) {} });
const m = document.querySelector('.lang-menu'); document.addEventListener('click', (e) => { if (m && !m.contains(e.target)) m.open = false; });
</script>
</body>
</html>
`, l);
}

const securityPage = (l) => textPage(l, SEC.T[l], (x) => '/' + SEC.T[x].slug, SEC.body(l, VER));
const legalPage = (k, l) => textPage(l, { ...LEGAL.P[k][l], updated: LEGAL.UP[l], back: LEGAL.BACK[l] }, (x) => LEGAL.href(k, x), LEGAL.P[k][l].body(), LEGAL.LANGS);

function sitemap() {
  const groups = [home, (x) => '/' + GUIDES[x].slug, (x) => '/' + AVIS.T[x].slug, (x) => '/' + SEC.T[x].slug];
  let s = '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n';
  groups.forEach((g, gi) => {
    for (const l of LANGS) {
      s += `  <url>\n    <loc>${SITE}${g(l)}</loc>\n    <lastmod>${TODAY}</lastmod>\n    <changefreq>${gi ? 'monthly' : 'weekly'}</changefreq>\n    <priority>${gi ? '0.8' : (l === 'en' ? '1.0' : '0.9')}</priority>\n`;
      for (const x of LANGS) s += `    <xhtml:link rel="alternate" hreflang="${HREFLANG[x]}" href="${SITE}${g(x)}"/>\n`;
      s += `    <xhtml:link rel="alternate" hreflang="x-default" href="${SITE}${g('en')}"/>\n  </url>\n`;
    }
  });
  for (const k of Object.keys(LEGAL.P)) for (const l of LEGAL.LANGS) s += `  <url>\n    <loc>${SITE}${LEGAL.href(k, l)}</loc>\n    <lastmod>${TODAY}</lastmod>\n    <priority>0.4</priority>\n  </url>\n`;
  return s + '</urlset>\n';
}

(async () => {
  let reviews = [];
  try { const r = await fetch(API); if (r.ok) reviews = (await r.json()).filter((x) => x && x.rating && x.text); } catch {}
  for (const l of LANGS) {
    write(home(l).slice(1) + 'index.html', page(l, reviews));
    write(GUIDES[l].slug + 'index.html', guidePage(l));
    write(AVIS.T[l].slug + 'index.html', avisPage(l, reviews));
    write(SEC.T[l].slug + 'index.html', securityPage(l));
  }
  // Adresse courte à partager : grwoth.io/avis
  write('avis/index.html', avisPage('fr', reviews));
  for (const k of Object.keys(LEGAL.P)) for (const l of LEGAL.LANGS) write(LEGAL.P[k][l].slug + 'index.html', legalPage(k, l));
  // Pour les chercheurs en sécurité (norme security.txt)
  write('.well-known/security.txt', `Contact: mailto:hello@grwoth.io\nExpires: ${new Date(Date.now() + 330 * 864e5).toISOString().slice(0, 10)}T00:00:00Z\nPreferred-Languages: fr, en\nCanonical: ${SITE}/.well-known/security.txt\nPolicy: ${SITE}/security/\n`);
  write('.nojekyll', '');
  // Adresse courte à partager : grwoth.io/securite
  write('securite/index.html', securityPage('fr'));
  { // main.js garde une copie du script de visites : toujours la même que TRACK
    const js = fs.readFileSync(path.join(ROOT, 'main.js'), 'utf8').split('\n'), i = js.findIndex((x) => x.includes('/api/track'));
    if (i < 0) throw new Error('main.js : script de visites introuvable');
    js[i] = TRACK; write('main.js', js.join('\n'));
  }
  write('sitemap.xml', sitemap());
  write('robots.txt', `User-agent: *\nAllow: /\nDisallow: /admin/\nDisallow: /equipe/\n\nSitemap: ${SITE}/sitemap.xml\n`);
  write(INDEXNOW_KEY + '.txt', INDEXNOW_KEY);
  write('404.html', require('./lien404.js')({ LANGS, NAMES, home, SITE, V }));
  console.log(`OK · v${VER} · ${MB} MB · ${reviews.length} avis · ${LANGS.length * 4 + 8} pages`);
})();
