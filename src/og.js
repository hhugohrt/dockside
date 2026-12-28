// Rend les images de partage /og/<langue>.png (1200x630) : electron src/og.js
const { app, BrowserWindow } = require('electron');
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..');
const T = {
  en: ['Your Windows desktop,', 'finally beautiful.', 'Free dock, widgets & top island for Windows 10 and 11'],
  fr: ['Ton bureau Windows,', 'enfin beau.', 'Dock, widgets et île gratuits pour Windows 10 et 11'],
  es: ['Tu escritorio de Windows,', 'por fin bonito.', 'Dock, widgets e isla gratis para Windows 10 y 11'],
  it: ['Il tuo desktop Windows,', 'finalmente bello.', 'Dock, widget e isola gratis per Windows 10 e 11'],
  de: ['Dein Windows-Desktop,', 'endlich schön.', 'Kostenloses Dock, Widgets & Insel für Windows 10 und 11'],
  zh: ['你的 Windows 桌面，', '终于好看了。', '免费的程序坞、桌面小组件与顶部岛 · Windows 10 和 11'],
  ru: ["Твой рабочий стол,","наконец красивый.","Бесплатный док, виджеты и остров для Windows 10 и 11"],
  pl: ["Twój pulpit Windows,","wreszcie piękny.","Darmowy dock, widżety i wyspa dla Windows 10 i 11"],
  tr: ["Windows masaüstün,","sonunda güzel.","Windows 10 ve 11 için ücretsiz dock, widget’lar ve ada"],
};
const icons = ['chrome', 'discord', 'spotify', 'whatsapp', 'notion', 'vscode', 'chatgpt', 'claude', 'cursor'];
const url = (f) => 'file:///' + path.join(ROOT, f).replace(/\\/g, '/');
function html(l) {
  const [a, b, c] = T[l];
  return `<!DOCTYPE html><html><head><meta charset="utf-8">
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@500;600;700&family=Instrument+Serif:ital@1&family=Playfair+Display:ital@1&display=block" rel="stylesheet">
<style>
*{margin:0;box-sizing:border-box}
body{width:1200px;height:630px;overflow:hidden;background:#000;color:#f5f5f7;font-family:Inter,"Microsoft YaHei",sans-serif;position:relative}
.glow{position:absolute;inset:0;background:radial-gradient(60% 70% at 50% 115%,rgba(120,90,255,.55),transparent 70%),radial-gradient(40% 50% at 15% 0%,rgba(60,120,255,.25),transparent 70%)}
.brand{position:absolute;top:44px;left:56px;display:flex;align-items:center;gap:12px;font-weight:600;font-size:26px}
.brand img{width:34px;height:34px}
.free{position:absolute;top:44px;right:56px;padding:9px 18px;border-radius:999px;background:rgba(255,255,255,.1);border:1px solid rgba(255,255,255,.15);font-size:19px;font-weight:600}
h1{position:absolute;top:150px;left:0;right:0;text-align:center;font-size:${l === 'zh' ? 76 : 72}px;line-height:1.04;letter-spacing:-.035em;font-weight:700}
h1 em{display:block;font-family:"Instrument Serif","Playfair Display",serif;font-style:italic;font-weight:400;font-size:${l === 'zh' || l === 'ru' ? 78 : 88}px;letter-spacing:-.01em}
p{position:absolute;top:370px;left:0;right:0;text-align:center;color:#a1a1a6;font-size:25px}
.dock{position:absolute;bottom:46px;left:50%;transform:translateX(-50%);display:flex;gap:14px;padding:13px 16px;border-radius:30px;background:rgba(255,255,255,.1);border:1px solid rgba(255,255,255,.16)}
.dock i{width:64px;height:64px;border-radius:16px;background-size:cover;background-position:center}
.dock i.big{width:84px;height:84px;margin-top:-20px}
.dock i.mid{width:72px;height:72px;margin-top:-8px}
</style></head><body><div class="glow"></div>
<div class="brand"><img src="${url('g-white.png')}">Grwoth Interface</div>
<div class="free">${{ en: 'Free', fr: 'Gratuit', es: 'Gratis', it: 'Gratis', de: 'Kostenlos', zh: '免费', ru: 'Бесплатно', pl: 'Za darmo', tr: 'Ücretsiz' }[l]}</div>
<h1>${a}<em>${b}</em></h1><p>${c}</p>
<div class="dock">${icons.map((n, i) => `<i class="${i === 4 ? 'big' : i === 3 || i === 5 ? 'mid' : ''}" style="background-image:url('${url('icons/' + n + '.png')}')"></i>`).join('')}</div>
</body></html>`;
}
app.whenReady().then(async () => {
  const w = new BrowserWindow({ width: 1200, height: 630, show: false, useContentSize: true, webPreferences: { offscreen: true } });
  for (const l of (process.argv[2] || Object.keys(T).join()).split(',')) {
    const f = path.join(ROOT, 'og', '_tmp.html');
    fs.writeFileSync(f, html(l));
    await w.loadFile(f);
    await w.webContents.executeJavaScript('document.fonts.ready.then(()=>new Promise(r=>setTimeout(r,400)))');
    const img = await w.webContents.capturePage({ x: 0, y: 0, width: 1200, height: 630 });
    fs.writeFileSync(path.join(ROOT, 'og', l + '.png'), img.resize({ width: 1200, height: 630 }).toPNG());
  }
  fs.unlinkSync(path.join(ROOT, 'og', '_tmp.html'));
  app.quit();
});
