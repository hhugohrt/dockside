// Page 404, qui fait aussi marcher les liens perso : grwoth.io/tom → l'accueil dans la langue de la personne, avec ?via=tom.
// Rien n'est gardé dans le navigateur : le nom suit dans l'adresse.
module.exports = ({ LANGS, NAMES, home, SITE, V }) => `<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Grwoth Interface</title><meta name="robots" content="noindex"><meta property="og:title" content="Grwoth Interface"><meta property="og:description" content="A dock, widgets and an island for Windows. Free."><meta property="og:image" content="${SITE}/og.png"><meta name="twitter:card" content="summary_large_image"><link rel="icon" href="/favicon.png"><link rel="stylesheet" href="/style.css?v=${V}"><style>.lien main{visibility:hidden}.lien body::before{content:"";position:fixed;left:50%;top:50%;width:44px;height:44px;margin:-22px;background:url(/g-white.png) center/contain no-repeat;opacity:.9}</style><script>
(function () {
  var m = /^\\/@?([a-z0-9][a-z0-9-]{0,22}[a-z0-9])\\/?$/i.exec(decodeURIComponent(location.pathname)); if (!m) return;
  var n = m[1].toLowerCase(), H = ${JSON.stringify(Object.fromEntries(LANGS.map((l) => [l, home(l)])))}, l = '', d = document.documentElement;
  d.classList.add('lien');
  try { l = localStorage.getItem('lang') || ''; } catch (e) {}
  l = H[l] ? l : (navigator.language || 'en').slice(0, 2);
  function go() { location.replace((H[l] || H.en) + '?via=' + n); }
  var t = setTimeout(go, 6000); // serveur trop lent : on ne perd pas la visite
  fetch('https://grwoth-avis.netlify.app/api/lien?n=' + n).then(function (r) { return r.json(); }).then(function (j) { clearTimeout(t); if (j.ok) go(); else d.classList.remove('lien'); }).catch(function () { clearTimeout(t); go(); });
})();
</script></head><body class="guide-page"><main class="article" style="text-align:center;padding-top:20vh"><p class="kicker">404</p><h1>Page not found.</h1><p class="article-lead">${LANGS.map((x) => `<a href="${home(x)}">${NAMES[x]}</a>`).join(' · ')}</p></main></body></html>\n`;
