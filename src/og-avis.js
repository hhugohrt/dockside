// Images de partage de la page des avis /og/avis-<langue>.png : electron src/og-avis.js
const { app, BrowserWindow } = require('electron');
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..');
const T = {
  en: ['What people', 'really think.', 'Reviews from Grwoth Interface users'],
  fr: ["Ce qu'ils en", 'pensent vraiment.', 'Les avis des utilisateurs de Grwoth Interface'],
  es: ['Lo que opinan', 'de verdad.', 'Reseñas de usuarios de Grwoth Interface'],
  it: ['Cosa ne pensano', 'davvero.', 'Le recensioni di chi usa Grwoth Interface'],
  de: ['Was andere', 'wirklich denken.', 'Bewertungen von Grwoth-Interface-Nutzern'],
  zh: ['大家的', '真实看法。', 'Grwoth Interface 用户评价'],
  ru: ["Что люди","думают на самом деле.","Отзывы пользователей Grwoth Interface"],
  pl: ["Co ludzie","naprawdę myślą.","Opinie użytkowników Grwoth Interface"],
  tr: ["İnsanlar","gerçekte ne düşünüyor.","Grwoth Interface kullanıcılarının yorumları"],
};
const logo = 'file:///' + path.join(ROOT, 'g-white.png').replace(/\\/g, '/');
const html = (l, avg) => `<!DOCTYPE html><html><head><meta charset="utf-8">
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@500;600;700&family=Instrument+Serif:ital@1&family=Playfair+Display:ital@1&display=block" rel="stylesheet">
<style>*{margin:0;box-sizing:border-box}
body{width:1200px;height:630px;overflow:hidden;background:#000;color:#f5f5f7;font-family:Inter,"Microsoft YaHei",sans-serif;padding:56px 64px;display:flex;flex-direction:column}
.brand{display:flex;align-items:center;gap:12px;font-weight:600;font-size:26px}.brand img{width:34px;height:34px}
main{margin-top:auto;display:flex;align-items:flex-end;justify-content:space-between;gap:40px}
h1{font-size:82px;line-height:1.02;letter-spacing:-.04em;font-weight:600}
h1 em{display:block;font-family:"Instrument Serif","Playfair Display",serif;font-weight:400;font-size:98px;letter-spacing:-.01em;color:#d9d9de;white-space:nowrap}
p{margin-top:26px;color:#a1a1a6;font-size:26px}
.n{text-align:right;flex:none}.n b{display:block;font-size:190px;line-height:.86;letter-spacing:-.06em;font-weight:600}
.n span{display:block;margin-top:22px;color:#ffd60a;font-size:44px;letter-spacing:5px;margin-right:-5px}</style></head>
<body><div class="brand"><img src="${logo}">Grwoth Interface</div>
<main><div><h1>${T[l][0]}<em>${T[l][1]}</em></h1><p>${T[l][2]}</p></div><div class="n"><b>${avg}</b><span>★★★★★</span></div></main></body></html>`;
app.whenReady().then(async () => {
  const r = await (await fetch('https://grwoth-avis.netlify.app/api/reviews')).json();
  const avg = (r.reduce((a, x) => a + x.rating, 0) / r.length).toFixed(1);
  const w = new BrowserWindow({ width: 1200, height: 630, show: false, useContentSize: true, webPreferences: { offscreen: true } });
  for (const l of (process.argv[2] || Object.keys(T).join()).split(',')) {
    const f = path.join(ROOT, 'og', '_tmp.html');
    fs.writeFileSync(f, html(l, 'en zh'.includes(l) ? avg : avg.replace('.', ',')));
    await w.loadFile(f);
    await w.webContents.executeJavaScript('document.fonts.ready.then(()=>new Promise(r=>setTimeout(r,400)))');
    const img = await w.webContents.capturePage({ x: 0, y: 0, width: 1200, height: 630 });
    fs.writeFileSync(path.join(ROOT, 'og', 'avis-' + l + '.png'), img.resize({ width: 1200, height: 630 }).toPNG());
  }
  fs.unlinkSync(path.join(ROOT, 'og', '_tmp.html'));
  app.quit();
});
