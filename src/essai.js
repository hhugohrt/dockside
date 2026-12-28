// « Essaie-le, ici même » : un bureau Grwoth jouable, dessiné en HTML aux vraies mesures de l'app sur un écran de
// portable (1280 × 720), avec ses icônes, ses textes et ses courbes. Comportement : main.js (« Fenêtre d'essai »),
// styles : style.css (« Fenêtre d'essai », unité --e = 1 px de l'app). Références : captures de l'app hors écran.
const T = {
  fr: { alt: 'Bureau Windows avec Grwoth Interface, à essayer', help: 'Aide', keys: 'Raccourcis', sound: 'Son', search: 'Rechercher', sleep: 'Écran de veille', none: 'Aucun événement aujourd’hui', sky: 'Nuageux', hl: 'H : 11° B : 9°', find: 'Rechercher des apps et des fichiers', open: 'Ouvrir Grwoth', openSub: 'Réglages, widgets, écran de veille et dock', pinned: 'Épinglées', all: 'Toutes les apps', recent: 'Récents', files: 'Les fichiers que tu ouvres apparaîtront ici.', nothing: 'Aucun résultat', general: 'Général', start: 'Démarrer', trash: 'Corbeille', cal: 'Calendrier Notion', songs: ['Contre-jour', 'Marée haute'], prev: 'Morceau précédent', play: 'Lecture ou pause', next: 'Morceau suivant', fav: 'Favori', pos: 'Position dans le morceau', back: 'Retour', loc: 'fr-FR' },
  en: { alt: 'Windows desktop with Grwoth Interface, ready to try', help: 'Help', keys: 'Shortcuts', sound: 'Sound', search: 'Search', sleep: 'Screen saver', none: 'No events today', sky: 'Cloudy', hl: 'H:11° L:9°', find: 'Search apps and files', open: 'Open Grwoth', openSub: 'Settings, widgets, screen saver and dock', pinned: 'Pinned', all: 'All apps', recent: 'Recent', files: 'Files you open will show up here.', nothing: 'No results', general: 'General', start: 'Start', trash: 'Recycle Bin', cal: 'Notion Calendar', songs: ['Backlight', 'High Tide'], prev: 'Previous track', play: 'Play or pause', next: 'Next track', fav: 'Favorite', pos: 'Position in the track', back: 'Back', loc: 'en-US' },
  es: { alt: 'Escritorio de Windows con Grwoth Interface, para probar', help: 'Ayuda', keys: 'Atajos', sound: 'Sonido', search: 'Buscar', sleep: 'Protector de pantalla', none: 'Ningún evento hoy', sky: 'Nublado', hl: 'Máx.: 11° Mín.: 9°', find: 'Buscar apps y archivos', open: 'Abrir Grwoth', openSub: 'Ajustes, widgets, salvapantallas y dock', pinned: 'Ancladas', all: 'Todas las apps', recent: 'Recientes', files: 'Los archivos que abras aparecerán aquí.', nothing: 'Sin resultados', general: 'General', start: 'Iniciar', trash: 'Papelera', cal: 'Notion Calendar', songs: ['Backlight', 'High Tide'], prev: 'Canción anterior', play: 'Reproducir o pausar', next: 'Canción siguiente', fav: 'Favorito', pos: 'Posición en la canción', back: 'Atrás', loc: 'es-ES' },
  it: { alt: 'Desktop Windows con Grwoth Interface, da provare', help: 'Aiuto', keys: 'Scorciatoie', sound: 'Audio', search: 'Cerca', sleep: 'Salvaschermo', none: 'Nessun evento oggi', sky: 'Nuvoloso', hl: 'Max: 11° Min: 9°', find: 'Cerca app e file', open: 'Apri Grwoth', openSub: 'Impostazioni, widget, salvaschermo e dock', pinned: 'Aggiunte', all: 'Tutte le app', recent: 'Recenti', files: 'I file che apri appariranno qui.', nothing: 'Nessun risultato', general: 'Generale', start: 'Avvia', trash: 'Cestino', cal: 'Notion Calendar', songs: ['Backlight', 'High Tide'], prev: 'Brano precedente', play: 'Riproduci o metti in pausa', next: 'Brano successivo', fav: 'Preferito', pos: 'Posizione nel brano', back: 'Indietro', loc: 'it-IT' },
  de: { alt: 'Windows-Desktop mit Grwoth Interface zum Ausprobieren', help: 'Hilfe', keys: 'Kürzel', sound: 'Ton', search: 'Suchen', sleep: 'Bildschirmschoner', none: 'Heute keine Termine', sky: 'Bewölkt', hl: 'H: 11° T: 9°', find: 'Apps und Dateien suchen', open: 'Grwoth öffnen', openSub: 'Einstellungen, Widgets, Bildschirmschoner und Dock', pinned: 'Angeheftet', all: 'Alle Apps', recent: 'Zuletzt verwendet', files: 'Dateien, die du öffnest, erscheinen hier.', nothing: 'Keine Ergebnisse', general: 'Allgemein', start: 'Start', trash: 'Papierkorb', cal: 'Notion Calendar', songs: ['Backlight', 'High Tide'], prev: 'Vorheriger Titel', play: 'Wiedergabe oder Pause', next: 'Nächster Titel', fav: 'Favorit', pos: 'Position im Titel', back: 'Zurück', loc: 'de-DE' },
  zh: { alt: '可试用的 Grwoth Interface Windows 桌面', help: '帮助', keys: '快捷键', sound: '声音', search: '搜索', sleep: '屏幕保护', none: '今天没有日程', sky: '多云', hl: '最高 11° 最低 9°', find: '搜索应用和文件', open: '打开 Grwoth', openSub: '设置、小组件、屏保和程序坞', pinned: '已固定', all: '所有应用', recent: '最近', files: '你打开的文件会显示在这里。', nothing: '无结果', general: '通用', start: '开始', trash: '回收站', cal: 'Notion 日历', songs: ['Backlight', 'High Tide'], prev: '上一首', play: '播放或暂停', next: '下一首', fav: '收藏', pos: '播放进度', back: '返回', loc: 'zh-CN' },
  ru: {"alt":"Рабочий стол Windows с Grwoth Interface, можно попробовать","help":"Помощь","keys":"Сочетания","sound":"Звук","search":"Поиск","sleep":"Заставка","none":"Сегодня нет событий","sky":"Облачно","hl":"Макс. 11° Мин. 9°","find":"Поиск приложений и файлов","open":"Открыть Grwoth","openSub":"Настройки, виджеты, заставка и док","pinned":"Закреплённые","all":"Все приложения","recent":"Недавние","files":"Здесь появятся открытые тобой файлы.","nothing":"Ничего не найдено","general":"Общая","start":"Пуск","trash":"Корзина","cal":"Notion Calendar","songs":["Backlight","High Tide"],"prev":"Предыдущая песня","play":"Воспроизвести или пауза","next":"Следующая песня","fav":"Избранное","pos":"Позиция в песне","back":"Назад","loc":"ru-RU"},
  pl: {"alt":"Pulpit Windows z Grwoth Interface do wypróbowania","help":"Pomoc","keys":"Skróty","sound":"Dźwięk","search":"Szukaj","sleep":"Wygaszacz ekranu","none":"Brak wydarzeń na dziś","sky":"Pochmurno","hl":"Maks. 11° Min. 9°","find":"Szukaj aplikacji i plików","open":"Otwórz Grwoth","openSub":"Ustawienia, widżety, wygaszacz i dock","pinned":"Przypięte","all":"Wszystkie aplikacje","recent":"Ostatnie","files":"Tutaj pojawią się otwierane pliki.","nothing":"Brak wyników","general":"Ogólny","start":"Start","trash":"Kosz","cal":"Notion Calendar","songs":["Backlight","High Tide"],"prev":"Poprzedni utwór","play":"Odtwórz lub wstrzymaj","next":"Następny utwór","fav":"Ulubione","pos":"Pozycja w utworze","back":"Wstecz","loc":"pl-PL"},
  tr: {"alt":"Denemeye hazır, Grwoth Interface’li Windows masaüstü","help":"Yardım","keys":"Kısayollar","sound":"Ses","search":"Ara","sleep":"Ekran koruyucu","none":"Bugün etkinlik yok","sky":"Bulutlu","hl":"Y: 11° D: 9°","find":"Uygulama ve dosya ara","open":"Grwoth’u aç","openSub":"Ayarlar, widget’lar, ekran koruyucu ve dock","pinned":"Sabitlenenler","all":"Tüm uygulamalar","recent":"Son kullanılanlar","files":"Açtığın dosyalar burada görünecek.","nothing":"Sonuç yok","general":"Genel","start":"Başlat","trash":"Geri Dönüşüm Kutusu","cal":"Notion Calendar","songs":["Backlight","High Tide"],"prev":"Önceki şarkı","play":"Oynat veya duraklat","next":"Sonraki şarkı","fav":"Favori","pos":"Şarkıdaki konum","back":"Geri","loc":"tr-TR"},
};
// Icônes : celles de l'app (menubar.rs et island.rs), mot pour mot
const S16 = {
  tray: '<path d="M4.5 6.5L8 10l3.5-3.5" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>',
  wifi: '<path d="M1.6 6.2a9.2 9.2 0 0 1 12.8 0M3.8 8.5a6 6 0 0 1 8.4 0M6 10.8a2.9 2.9 0 0 1 4 0" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/><circle cx="8" cy="13" r="1.1" fill="currentColor"/>',
  vol: '<path d="M2.5 6h2.3L8 3.4v9.2L4.8 10H2.5z" fill="currentColor"/><path d="M10.4 5.6a3.4 3.4 0 0 1 0 4.8M12.3 3.8a6 6 0 0 1 0 8.4" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/>',
  search: '<circle cx="7" cy="7" r="4.3" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M10.2 10.2L13.6 13.6" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/>',
  ctrl: '<rect x="1.5" y="2.5" width="13" height="4.6" rx="2.3" fill="none" stroke="currentColor" stroke-width="1.3"/><circle cx="4.4" cy="4.8" r="1.3" fill="currentColor"/><rect x="1.5" y="8.9" width="13" height="4.6" rx="2.3" fill="currentColor"/><circle cx="11.6" cy="11.2" r="1.3" fill="#000" fill-opacity="0.55"/>',
  moon: '<path d="M13.4 9.9A5.8 5.8 0 0 1 6.1 2.6a5.8 5.8 0 1 0 7.3 7.3z" fill="currentColor"/>',
};
const S24 = {
  spk: '<path d="M4 9.5h3.5L12 5v14l-4.5-4.5H4z" fill="currentColor"/><path d="M15.5 8.5a5 5 0 0 1 0 7M18 6a8.5 8.5 0 0 1 0 12" stroke="currentColor" stroke-width="1.9" fill="none" stroke-linecap="round"/>',
  prev: '<path d="M11 12l9-6v12zM2.5 12l9-6v12z" fill="currentColor"/>',
  next: '<path d="M13 12L4 6v12zM21.5 12l-9-6v12z" fill="currentColor"/>',
  play: '<path class="pl" d="M7 4.5v15l13-7.5z" fill="currentColor"/><g class="pa" fill="currentColor"><rect x="5.5" y="4" width="4.6" height="16" rx="1.4"/><rect x="13.9" y="4" width="4.6" height="16" rx="1.4"/></g>',
  back: '<path d="M15 5l-7 7 7 7" stroke="currentColor" stroke-width="2.4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>',
  bt: '<path d="M7 7.5l10 9-5 4.5V3l5 4.5-10 9" stroke="currentColor" stroke-width="1.9" fill="none" stroke-linecap="round" stroke-linejoin="round"/>',
  star: '<path d="M12 3.2l2.7 5.6 6.1.8-4.5 4.2 1.1 6.1L12 17l-5.4 2.9 1.1-6.1-4.5-4.2 6.1-.8z" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/>',
  out: '<rect x="4" y="5" width="16" height="11" rx="2" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M2.5 19h19" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>',
  devs: '<path d="M4 14v-2a8 8 0 0 1 16 0v2" stroke="currentColor" stroke-width="1.9" fill="none" stroke-linecap="round"/><rect x="3" y="13.5" width="4.5" height="6.5" rx="1.8" fill="currentColor"/><rect x="16.5" y="13.5" width="4.5" height="6.5" rx="1.8" fill="currentColor"/>',
  chev: '<path d="M9 5l7 7-7 7" stroke="currentColor" stroke-width="2.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>',
  gear: '<circle cx="12" cy="12" r="2.9" stroke="currentColor" stroke-width="1.8" fill="none"/><path d="M18.7 10.2L21.2 10.4L21.2 13.6L18.7 13.8L18.0 15.4L19.6 17.4L17.4 19.6L15.4 18.0L13.8 18.7L13.6 21.2L10.4 21.2L10.2 18.7L8.6 18.0L6.6 19.6L4.4 17.4L6.0 15.4L5.3 13.8L2.8 13.6L2.8 10.4L5.3 10.2L6.0 8.6L4.4 6.6L6.6 4.4L8.6 6.0L10.2 5.3L10.4 2.8L13.6 2.8L13.8 5.3L15.4 6.0L17.4 4.4L19.6 6.6L18.0 8.6z" stroke="currentColor" stroke-width="1.8" fill="none" stroke-linejoin="round"/>',
  power: '<path d="M12 3.5v8M7.3 6.6a7.3 7.3 0 1 0 9.4 0" stroke="currentColor" stroke-width="2.2" fill="none" stroke-linecap="round"/>',
  cloud: '<path d="M7.2 18.5a4.7 4.7 0 0 1-.5-9.38A6 6 0 0 1 18.2 10.6a4 4 0 0 1-.5 7.9z" fill="currentColor"/>',
  nav: '<path d="M21 3L3 10.8l7.6 2.6L13.2 21z" fill="currentColor"/>',
};
const i16 = (k) => `<svg viewBox="0 0 16 16" aria-hidden="true">${S16[k]}</svg>`;
const i24 = (k, c) => `<svg viewBox="0 0 24 24" aria-hidden="true"${c ? ` class="${c}"` : ''}>${S24[k]}</svg>`;

// Dock : applis épinglées (« more » : cachées sur téléphone). Les autres s'ajoutent au dock quand on les ouvre
const PINS = [['chrome', 'Google Chrome'], ['discord', 'Discord'], ['spotify', 'Spotify'], ['whatsapp', 'WhatsApp'], ['notion', 'Notion', 1], ['vscode', 'Visual Studio Code', 1], ['chatgpt', 'ChatGPT', 1], ['claude', 'Claude', 1]];
const MORE = [['cursor', 'Cursor'], ['powerpoint', 'PowerPoint'], ['notioncal', null], ['grwoth-interface', 'Grwoth Interface']];
const icon = (id) => `/icons/${id}.${/^(start|trash|grwoth-interface)$/.test(id) ? 'webp?v=1' : 'png?v=1797104100'}`;
const img = (id, n) => `<img src="${icon(id)}" width="${n}" height="${n}" alt="" decoding="async" draggable="false" loading="lazy">`;

// Courbes de la bourse (tracés courts, comme dans le widget)
const LINES = [
  'M0 14 3 15 6 9 9 10 14 6 20 8 26 7 32 8 38 5 44 7 50 3 54 2 58 6 64 7 72 7 80 7 91 7',
  'M0 17 4 14 8 10 13 9 18 11 24 8 30 9 36 6 42 9 48 5 54 8 60 7 66 5 72 8 78 6 84 7 88 3 91 1',
  'M0 13 3 18 7 5 12 6 17 9 22 6 27 10 32 13 37 8 42 10 47 6 52 3 56 11 62 9 68 10 74 12 80 17 85 16 91 12',
];

function parts(l) {
  const x = T[l];
  const n = (v, d) => v.toLocaleString(x.loc, { minimumFractionDigits: d, maximumFractionDigits: d });
  const pct = (v) => (l === 'tr' ? '+%' + n(v, 2) : '+' + n(v, 2) + (/^(fr|de|es|ru)$/.test(l) ? ' %' : '%'));
  const covers = '<i class="es-art"><img src="/envoi/portrait.webp" width="640" height="640" alt="" loading="lazy" decoding="async" draggable="false"><img src="/essai/maree.webp" width="400" height="400" alt="" loading="lazy" decoding="async" draggable="false"></i>';
  const wave = '<i class="es-wave"><u></u><u></u><u></u><u></u><u></u></i>';
  const btn = (a, label, inner, c) => `<button type="button" class="es-b${c ? ' ' + c : ''}" data-a="${a}" aria-label="${label}">${inner}</button>`;
  const seek = `<input type="range" class="es-r es-seek" min="0" max="1000" value="360" aria-label="${x.pos}">`;
  const ctl = btn('prev', x.prev, i24('prev')) + btn('play', x.play, i24('play'), 'es-play') + btn('next', x.next, i24('next'));
  const vol = (id, name, v, ic) => `<div class="es-row"><i class="es-ric">${ic}</i><p><b>${name}</b><span>${v} %</span></p><input type="range" class="es-r es-vol" min="0" max="100" value="${v}" style="--v:${v}%" aria-label="${name}"><i class="es-spk">${i24('spk')}</i></div>`;
  const app = ([id, name, more]) => `<button type="button" class="es-app${more ? ' more' : ''}" data-app="${id}" data-n="${name || x.cal}" aria-label="${name || x.cal}">${img(id, 46)}<u></u></button>`;
  const meteo = (a, b) => `<div class="es-w es-s es-meteo" style="--x:${a};--y:${b}"><b>Paris${i24('nav')}</b><strong>10°</strong>${i24('cloud')}<span>${x.sky}<br><em>${x.hl}</em></span></div>`;
  const cal = (a, b) => `<div class="es-w es-s es-cal" style="--x:${a};--y:${b}"><b data-es="day">&nbsp;</b><strong data-es="num">&nbsp;</strong><span>${x.none}</span></div>`;
  const ile = (id) => `<div class="es-isl"${id}><div class="es-clip">
          <button type="button" class="es-l es-c" data-a="open" aria-label="Grwoth">${covers}${wave}</button>
          <div class="es-l es-x"><div class="es-top">${covers}<p><b data-es="song">${x.songs[0]}</b><span>Grwoth</span></p>${wave}</div>
            <div class="es-prog"><span data-es="cur">1:12</span>${seek}<span data-es="left">-2:07</span></div>
            <div class="es-ctl">${btn('fav', x.fav, i24('star'), 'es-fav')}${ctl}${btn('mixer', x.sound, i24('out'), 'es-out')}</div></div>
          <div class="es-l es-mix"><header>${btn('back', x.back, i24('back'))}<b>${x.sound}</b><i>${i24('bt')}</i><i>${i24('devs')}</i></header>${vol('master', x.general, 54, i24('spk'))}${vol('spotify', 'Spotify', 72, img('spotify', 30))}${vol('discord', 'Discord', 40, img('discord', 30))}</div>
        </div></div>`;
  return { x, img, meteo, cal, ile, covers, wave, btn, seek, ctl, app, n, pct };
}
exports.parts = parts;

exports.html = (l) => {
  const { x, meteo, cal, ile, covers, wave, btn, seek, ctl, app, n, pct } = parts(l);
  const apps = [...PINS, ...MORE].map((p) => [p[0], p[1] || x.cal]);
  const az = [...apps].sort((a, b) => a[1].localeCompare(b[1], x.loc)).map((p) => p[0]);
  const stock = (s, name, price, up, i) => `<div class="es-st"><p><b>${s}</b><span>${name}</span></p><svg viewBox="0 0 91 28" aria-hidden="true"><path d="${LINES[i]} V27 H0z" fill="url(#es-g)"/><path d="${LINES[i]}" fill="none" stroke="#30d158" stroke-width="1.5" stroke-linejoin="round"/><path d="M0 27h91" stroke="#fff" stroke-opacity=".35" stroke-width=".7" stroke-dasharray="1.5 1.8"/></svg><p><b>${price}</b><em>${pct(up)}</em></p></div>`;
  return `<div class="screen es" id="es" role="group" aria-label="${x.alt}" data-lang="${x.loc}" data-songs='${JSON.stringify(x.songs)}' data-i="c" data-t="0" data-playing>
      <div class="es-in">
        <img class="es-wall" src="/envoi/mer.webp" width="1600" height="900" alt="" loading="lazy" decoding="async" draggable="false">

        ${meteo(20, 44)}
        ${cal(200, 44)}
        <div class="es-w es-m es-heure" style="--x:20;--y:224"><b data-es="long">&nbsp;</b><strong data-es="hm">12:00</strong><i><u></u></i></div>
        <div class="es-w es-m es-mus" style="--x:20;--y:404">${covers}<div><b data-es="song">${x.songs[0]}</b><span>Grwoth</span>${seek}<p><span data-es="cur">1:12</span><span data-es="left">-2:07</span></p><div class="es-ctl">${ctl}</div></div>${wave}</div>
        <div class="es-w es-m es-bourse" style="--x:916;--y:44"><svg width="0" height="0" aria-hidden="true"><linearGradient id="es-g" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#30d158" stop-opacity=".45"/><stop offset="1" stop-color="#30d158" stop-opacity="0"/></linearGradient></svg>${stock('CAC 40', 'CAC 40', n(8382, 0) + ' €', 0.32, 0)}${stock('AAPL', 'Apple Inc.', n(345.67, 2) + ' $', 0.95, 1)}${stock('NVDA', 'NVIDIA Corporation', n(141.83, 2) + ' $', 0.72, 2)}</div>

        <div class="es-bar"><img src="/g-white.png" width="14" height="14" alt=""><span>${x.help}</span><span>${x.keys}</span><p>${i16('tray')}${i16('wifi')}<button type="button" data-a="mixer" aria-label="${x.sound}">${i16('vol')}</button><button type="button" data-a="search" aria-label="${x.search}">${i16('search')}</button>${i16('ctrl')}<button type="button" data-a="lock" aria-label="${x.sleep}">${i16('moon')}</button><time data-es="bar">12:00</time></p></div>

        ${ile(' id="es-isl"')}

        <div class="es-start" id="es-start" inert>
          <label class="es-find">${i16('search')}<input type="text" placeholder="${x.find}" aria-label="${x.find}" autocomplete="off" spellcheck="false" maxlength="40"></label>
          <a class="es-open" href="#features"><i><img src="/g-white.png" width="18" height="18" alt=""></i><p><b>${x.open}</b><span>${x.openSub}</span></p>${i24('chev')}</a>
          <div class="es-h"><b data-pinned="${x.pinned}" data-all="${x.all}">${x.pinned}</b><button type="button" data-a="all"><span data-pinned="${x.all}" data-all="${x.pinned}">${x.all}</span>${i24('chev')}</button></div>
          <div class="es-grid">${apps.map(([id, name]) => `<button type="button" data-open="${id}" data-n="${name}" style="--o:${az.indexOf(id)}">${img(id, 46)}<span>${name}</span></button>`).join('')}<p class="es-none" hidden>${x.nothing}</p></div>
          <div class="es-rec"><b>${x.recent}</b><span>${x.files}</span></div>
          <footer><i>G</i><b>Grwoth</b><span>${i24('gear')}</span><span>${i24('power')}</span></footer>
        </div>

        <div class="es-dock" id="es-dock"><i class="es-plate"></i>
          <button type="button" class="es-app" data-app="start" data-n="${x.start}" aria-label="${x.start}">${img('start', 46)}</button><i class="es-sep"></i>${PINS.map(app).join('')}<i class="es-sep" data-extra hidden></i>${MORE.map((m) => app(m).replace('class="es-app"', 'class="es-app" data-extra hidden')).join('')}<i class="es-sep"></i><button type="button" class="es-app" data-app="trash" data-n="${x.trash}" aria-label="${x.trash}">${img('trash', 46)}</button>
          <span class="es-tip" aria-hidden="true"></span>
        </div>

        <div class="es-lock" id="es-lock" inert><img src="/essai/veille.webp" width="1280" height="720" alt="" loading="lazy" decoding="async" draggable="false"><img src="/envoi/mer.webp" width="1600" height="900" alt="" loading="lazy" decoding="async" draggable="false">
          <div><b data-es="long">&nbsp;</b><strong data-es="hm">12:00</strong>${covers}<p><b data-es="song">${x.songs[0]}</b><span>Grwoth</span>${wave}</p>${seek}<p class="es-tm"><span data-es="cur">1:12</span><span data-es="left">-2:07</span></p><div class="es-ctl">${btn('fav', x.fav, i24('star'), 'es-fav')}${ctl}</div></div>
        </div>
      </div>
    </div>`;
};
