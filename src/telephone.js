// Sur téléphone et tablette, un .exe ne sert à rien : les boutons « Télécharger » deviennent « Envoyer le lien ».
// Appliqué à toutes les pages par fill() (build.js). Détection et partage : scripts ci-dessous, styles : « Téléphone ».
const T = {
  fr: { small: 'Gratuit, pour ton PC Windows', big: 'Envoyer le lien', nav: 'Envoyer le lien', tip: 'Grwoth s’installe sur un PC Windows. Envoie-toi le lien, puis ouvre-le sur ton PC.', done: 'Lien copié', paste: 'Colle-le dans un message pour toi', text: 'Grwoth Interface, gratuit pour Windows' },
  en: { small: 'Free, for your Windows PC', big: 'Send the link', nav: 'Send the link', tip: 'Grwoth installs on a Windows PC. Send yourself the link, then open it there.', done: 'Link copied', paste: 'Paste it in a message to yourself', text: 'Grwoth Interface, free for Windows' },
  es: { small: 'Gratis, para tu PC con Windows', big: 'Enviar el enlace', nav: 'Enviar el enlace', tip: 'Grwoth se instala en un PC con Windows. Envíate el enlace y ábrelo en tu PC.', done: 'Enlace copiado', paste: 'Pégalo en un mensaje para ti', text: 'Grwoth Interface, gratis para Windows' },
  it: { small: 'Gratis, per il tuo PC Windows', big: 'Invia il link', nav: 'Invia il link', tip: 'Grwoth si installa su un PC Windows. Inviati il link, poi aprilo sul PC.', done: 'Link copiato', paste: 'Incollalo in un messaggio per te', text: 'Grwoth Interface, gratis per Windows' },
  de: { small: 'Kostenlos, für deinen Windows-PC', big: 'Link senden', nav: 'Link senden', tip: 'Grwoth wird auf einem Windows-PC installiert. Schick dir den Link und öffne ihn dort.', done: 'Link kopiert', paste: 'Füg ihn in eine Nachricht an dich ein', text: 'Grwoth Interface, kostenlos für Windows' },
  zh: { small: '免费，适用于 Windows 电脑', big: '发送链接', nav: '发送链接', tip: 'Grwoth 需要安装在 Windows 电脑上。把链接发给自己，然后在电脑上打开。', done: '链接已复制', paste: '粘贴到发给自己的消息里', text: 'Grwoth Interface，Windows 免费使用' },
  ru: {"small":"Бесплатно, для ПК с Windows","big":"Отправить ссылку","nav":"Ссылка","tip":"Grwoth устанавливается на ПК с Windows. Отправь себе ссылку и открой её там.","done":"Скопировано","paste":"Вставь её в сообщение себе","text":"Grwoth Interface, бесплатно для Windows"},
  pl: {"small":"Za darmo, na komputer z Windows","big":"Wyślij link","nav":"Wyślij link","tip":"Grwoth instaluje się na komputerze z Windows. Wyślij sobie link i otwórz go tam.","done":"Skopiowano","paste":"Wklej go w wiadomości do siebie","text":"Grwoth Interface, za darmo dla Windows"},
  tr: {"small":"Ücretsiz, Windows bilgisayarın için","big":"Bağlantıyı gönder","nav":"Gönder","tip":"Grwoth bir Windows bilgisayara kurulur. Bağlantıyı kendine gönder, sonra orada aç.","done":"Kopyalandı","paste":"Kendine bir mesaja yapıştır","text":"Grwoth Interface, Windows için ücretsiz"},
};
const ICON = '<svg class="win ph-ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M4.5 15.500V6.800c0-1 .8-1.800 1.800-1.800h11.400c1 0 1.800.8 1.800 1.800v8.700M2.500 18.500h19M12 14V8.300m-2.600 2.500L12 8.200l2.600 2.600" fill="none" stroke="#fff" stroke-width="1.800" stroke-linecap="round" stroke-linejoin="round"/></svg>'.replace(/(\.\d*?[1-9])0+(?=\D)/g, '$1').replace(/\.0+(?=\D)/g, '');

// Dans l'en-tête, avant tout affichage : aucun bouton ne change sous les yeux
exports.HEAD = `<script>(function(n){if(/Android|iPhone|iPad|iPod|Mobile/i.test(n.userAgent)&&!/Windows NT/.test(n.userAgent)||/Mac/.test(n.platform)&&n.maxTouchPoints>1)document.documentElement.classList.add('phone')})(navigator)</script>`;
exports.tip = (l) => `<p class="ph-tip">${T[l].tip}</p>`;

const script = (l, url) => `<script>
if (document.documentElement.classList.contains('phone')) { const via = (new URLSearchParams(location.search).get('via') || '').toLowerCase().replace(/[^a-z0-9-]/g, ''), url = via ? 'https://grwoth.io/' + via : '${url}'; for (const a of document.querySelectorAll('[data-dl]')) {
  a.removeAttribute('data-dl'); a.href = url; let back = 0;
  a.addEventListener('click', async (e) => {
    e.preventDefault();
    if (navigator.share) { try { await navigator.share({ title: 'Grwoth Interface', text: ${JSON.stringify(T[l].text)}, url }); return; } catch (x) { if (x.name === 'AbortError') return; } }
    let ok = false;
    try { await navigator.clipboard.writeText(url); ok = true; } catch (x) {
      const t = document.createElement('textarea'); t.value = url; t.style.cssText = 'position:fixed;opacity:0'; t.readOnly = true; document.body.append(t); t.select(); t.setSelectionRange(0, 99); try { ok = document.execCommand('copy'); } catch (y) {} t.remove();
    }
    if (!ok) { location.href = 'mailto:?subject=Grwoth%20Interface&body=' + encodeURIComponent(url); return; }
    a.classList.add('copied'); clearTimeout(back); back = setTimeout(() => a.classList.remove('copied'), 3200);
  });
} }
</script>
`;

exports.apply = (h, l, url) => {
  const t = T[l];
  h = h.replace(/(<a class="store"[\s\S]*?)(<svg class="win"[\s\S]*?<\/svg>)(\s*)<span class="store-txt">([\s\S]*?)<\/span>/g, (m, a, svg, sp, txt) =>
    `${a}${svg.replace('class="win"', 'class="win pc-only"')}${ICON}${sp}<span class="store-txt pc-only">${txt}</span><span class="store-txt ph-txt"><small>${t.small}</small><b>${t.big}</b></span><span class="store-txt ph-ok" role="status"><small>${t.paste}</small><b>${t.done}</b></span>`);
  h = h.replace(/(<a class="btn-white"[^>]*data-dl[^>]*>)([^<]*)(<\/a>)/g, (m, a, txt, z) => `${a}<span class="pc-only">${txt}</span><span class="ph-nav">${t.nav}</span><span class="ph-ok">${t.done}</span>${z}`);
  return h.replace('</body>', () => script(l, url) + '</body>');
};
