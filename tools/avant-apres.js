// Fabrique avant/*.webp (section « Avant / après »). Usage, depuis le dossier parent, avec le site servi sur le port 5385 :
//   node dockside-site/tools/avant-apres.js <dossier de travail : fond.jpg et ico/*.png (icônes Windows normales)> [langues]
const fs = require('fs'), path = require('path'), R = path.join(__dirname, '..', '..'), S = path.resolve(process.argv[2]);
const pp = require(R + '/vice-guide/node_modules/puppeteer-core'), sharp = require(R + '/devtech/node_modules/sharp');
const OUT = R + '/dockside-site/avant/', LANGS = (process.argv[3] || 'fr,en,es,it,de,zh,ru,pl,tr').split(',');
const L = { // corbeille, ce PC, dossiers, rechercher, date
  fr: ['Corbeille', 'Ce PC', 'Cours', 'Photos', 'Rechercher', '26/12/2026'], en: ['Recycle Bin', 'This PC', 'School', 'Photos', 'Search', '12/26/2026'],
  es: ['Papelera', 'Este equipo', 'Clase', 'Fotos', 'Buscar', '26/12/2026'], it: ['Cestino', 'Questo PC', 'Scuola', 'Foto', 'Cerca', '26/12/2026'],
  de: ['Papierkorb', 'Dieser PC', 'Schule', 'Fotos', 'Suchen', '26.12.2026'], zh: ['回收站', '此电脑', '学校', '照片', '搜索', '2026/12/26'],
  ru: ['Корзина', 'Этот компьютер', 'Учёба', 'Фото', 'Поиск', '26.12.2026'], pl: ['Kosz', 'Ten komputer', 'Szkoła', 'Zdjęcia', 'Wyszukaj', '26.12.2026'], tr: ['Geri Dönüşüm Kutusu', 'Bu bilgisayar', 'Okul', 'Fotoğraflar', 'Ara', '26.12.2026'],
};
const b64 = (f) => 'data:image/' + (f.endsWith('jpg') ? 'jpeg' : 'png') + ';base64,' + fs.readFileSync(f).toString('base64');
const wall = b64(S + '/fond.jpg'), ico = (n) => b64(S + '/ico/' + n + '.png');
const before = (l, tel) => {
  const [bin, pc, a, b, find, date] = L[l], w = tel ? 480 : 1280, h = tel ? 500 : 720;
  const d = (i, n) => `<div class="d"><img src="${ico(i)}"><span>${n}</span></div>`;
  const apps = (tel ? ['explorer', 'chrome', 'discord', 'spotify', 'whatsapp'] : ['explorer', 'chrome', 'discord', 'spotify', 'whatsapp', 'notion', 'vscode', 'chatgpt', 'claude']);
  return `<!DOCTYPE html><html lang="${l}"><meta charset="utf-8"><style>*{box-sizing:border-box}body{margin:0;width:${w}px;height:${h}px;overflow:hidden;position:relative;font:12px "Segoe UI Variable Text","Segoe UI","Microsoft YaHei UI",sans-serif;color:#fff;background:url(${wall}) ${tel ? '38%' : '50%'} 50%/cover}
  .d{width:76px;margin:0 0 14px;text-align:center;text-shadow:0 1px 3px #000,0 0 2px #000}.d img{display:block;width:44px;height:44px;margin:0 auto 4px}.desk{position:absolute;left:6px;top:10px}
  .bar{position:absolute;left:0;right:0;bottom:0;height:48px;background:rgba(30,30,32,.94);border-top:1px solid rgba(255,255,255,.1);display:flex;justify-content:center;align-items:center;gap:4px${tel ? ';padding-right:86px' : ''}}
  .i{position:relative;width:${tel ? 38 : 42}px;height:40px;display:grid;place-items:center;border-radius:4px}.i img{width:24px;height:24px}.on::after{content:"";position:absolute;bottom:2px;width:6px;height:3px;border-radius:2px;background:#9a9a9e}.i.act{background:rgba(255,255,255,.09)}.i.act::after{width:16px;background:#4cc2ff}
  .win{display:grid;grid-template-columns:11px 11px;gap:2px}.win b{height:11px;background:linear-gradient(135deg,#6fd3ff,#1b90e8);border-radius:1px}
  .s{width:196px;height:34px;margin:0 6px 0 2px;border-radius:17px;background:rgba(255,255,255,.09);border:1px solid rgba(255,255,255,.1);display:flex;align-items:center;gap:10px;padding:0 13px;font-size:13px;color:rgba(255,255,255,.75)}
  .t{position:absolute;right:12px;top:0;height:48px;display:flex;align-items:center;gap:11px;text-align:right;line-height:16px}svg{width:16px;height:16px;display:block}</style>
  <div class="desk">${d('corbeille', bin)}${d('pc', pc)}${d('explorer', a)}${tel ? '' : d('explorer', b)}</div>
  <div class="bar"><div class="i"><div class="win"><b></b><b></b><b></b><b></b></div></div>${tel ? '' : `<div class="s"><svg viewBox="0 0 16 16"><circle cx="6.8" cy="6.8" r="4.6" fill="none" stroke="#fff" stroke-width="1.4"/><path d="M10.3 10.3L14 14" stroke="#fff" stroke-width="1.5" stroke-linecap="round"/></svg>${find}</div>`}${apps.map((n, i) => `<div class="i${i === 1 ? ' on act' : i === 2 || i === 3 ? ' on' : ''}"><img src="${ico(n)}"></div>`).join('')}
  <div class="t">${tel ? '' : `<svg viewBox="0 0 16 16"><path d="M4 10l4-4 4 4" fill="none" stroke="#fff" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/></svg><svg viewBox="0 0 16 16"><path d="M1.6 6.2a9.2 9.2 0 0 1 12.8 0M3.8 8.5a6 6 0 0 1 8.4 0M6 10.8a2.9 2.9 0 0 1 4 0" fill="none" stroke="#fff" stroke-width="1.3" stroke-linecap="round"/><circle cx="8" cy="13" r="1" fill="#fff"/></svg><svg viewBox="0 0 16 16"><path d="M2.5 6h2.3L8 3.4v9.2L4.8 10H2.5z" fill="none" stroke="#fff" stroke-width="1.2" stroke-linejoin="round"/><path d="M10.4 5.6a3.4 3.4 0 0 1 0 4.8M12.3 3.8a6 6 0 0 1 0 8.4" fill="none" stroke="#fff" stroke-width="1.2" stroke-linecap="round"/></svg>`}<div>17:26<br>${date}</div></div></div></html>`;
};
(async () => {
  fs.mkdirSync(OUT, { recursive: true });
  const b = await pp.launch({ executablePath: R + '/bizclub-reel/node_modules/.remotion/chrome-headless-shell/win64/chrome-headless-shell-win64/chrome-headless-shell.exe', args: ['--no-sandbox', '--hide-scrollbars'] });
  const save = (buf, name, tel) => sharp(buf).resize(tel ? 960 : 1920, tel ? 1000 : 1080, { fit: 'fill' }).webp({ quality: 80, effort: 6 }).toFile(OUT + name + (tel ? '-tel' : '') + '.webp');
  const one = async (l, tel) => {
    const g = await b.newPage(), w = tel ? 480 : 1280, h = tel ? 500 : 720;
    await g.setViewport({ width: w, height: h, deviceScaleFactor: tel ? 2 : 1.5 });
    await g.setContent(before(l, tel)); await g.evaluate(() => Promise.all([...document.images].map((i) => i.decode())));
    await save(await g.screenshot(), 'avant-' + l, tel);
    // Après : la vraie fenêtre d'essai du site, agrandie à tout l'écran, à la même heure
    await g.evaluateOnNewDocument(() => { const T = new Date(2026, 11, 26, 17, 26, 24).getTime(), D = Date; window.Date = class extends D { constructor(...a) { a.length ? super(...a) : super(T); } static now() { return D.now(); } }; try { localStorage.setItem('lang', 'en'); } catch {} });
    await g.emulateMediaFeatures([{ name: 'prefers-reduced-motion', value: 'reduce' }]);
    await g.goto('http://localhost:5385/' + (l === 'en' ? '' : l + '/'), { waitUntil: 'networkidle2' });
    await g.evaluate(async (wall, tel) => {
      const es = document.getElementById('es'); document.body.replaceChildren(es); document.documentElement.scrollTop = 0;
      es.style.cssText = 'position:fixed;inset:0;width:100vw;height:100vh;max-width:none;aspect-ratio:auto;border-radius:0;box-shadow:none;opacity:1;transform:none;margin:0';
      const im = es.querySelector('.es-wall'); im.src = wall; if (tel) im.style.objectPosition = '38% 50%';
      const at = (s, x, y) => { const n = es.querySelector(s); n.style.setProperty('--x', x, 'important'); n.style.setProperty('--y', y); };
      if (tel) { at('.es-meteo', 124, 44); at('.es-cal', 304, 44); at('.es-heure', 124, 224); es.querySelector('.es-mus').remove(); } else { at('.es-meteo', 916, 44); at('.es-cal', 1096, 44); at('.es-heure', 916, 224); at('.es-mus', 916, 404); at('.es-bourse', 20, 44); }
      es.querySelector('.es-x [data-a=next]').click(); const k = es.querySelector('.es-seek'); k.value = 360; k.dispatchEvent(new Event('input')); if (!tel) es.dataset.i = 'x';
      es.querySelectorAll('.es-wave').forEach((w) => [0.55, 1, 0.4, 0.8, 0.6].forEach((v, i) => { w.children[i].style.transform = 'scaleY(' + v + ')'; }));
      await Promise.all([...es.querySelectorAll('img')].map((i) => { i.loading = 'eager'; return i.decode().catch(() => {}); })); await document.fonts.ready;
      dispatchEvent(new Event('resize'));
    }, wall, tel);
    await new Promise((r) => setTimeout(r, 500));
    await save(await g.screenshot(), 'apres-' + l, tel);
    await g.close();
  };
  for (const l of LANGS) await Promise.all([one(l, false), one(l, true)]);
  await b.close();
  console.log(fs.readdirSync(OUT).map((f) => f + ' ' + Math.round(fs.statSync(OUT + f).size / 1024) + ' Ko').join('\n'));
})().catch((e) => { console.error(e); process.exit(1); });
