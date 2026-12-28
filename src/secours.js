// Version de secours : quand une nouvelle version est proposée, la 1.7.70 reste à portée de main pour ceux que leur antivirus bloque.
// Rien ne s'affiche tant que la version proposée EST la version de secours. Appliqué à toutes les pages par fill() (build.js).
// ATTENTION à la publication : garder la release 1.7.70 en « latest » sur GitHub (gh release create … --latest=false), sinon la 1.7.70
// se met à jour toute seule 20 s après son lancement, vers la version que l'antivirus vient de bloquer.
const OLD = '1.7.70', FILE = 'Grwoth-Interface-Setup.exe';
const URL = `https://github.com/hhugohrt/dockside/releases/download/v${OLD}/${FILE}`;
const T = {
  fr: { ask: 'Ton antivirus bloque ?', get: `Télécharge la version ${OLD}`, on: 'Ton téléchargement démarre', open: 'Ouvre <b>{F}</b> quand il est prêt.',
    q: 'Ça ne marche pas ?', p: `Si ton antivirus ou ton navigateur bloque le fichier, prends la version ${OLD}. Elle est un peu plus ancienne, et elle marche très bien.`, btn: `Télécharger la ${OLD}`,
    on2: `La ${OLD} se télécharge`, still: 'Toujours bloqué ?', help: 'Demande de l’aide sur Discord', keep: 'Garde ton antivirus allumé.', why: 'Pourquoi ça arrive', ok: 'C’est bon, fermer',
    sec: `<b>On propose deux versions.</b> La plus récente, et la ${OLD} si un antivirus bloque la première. À sa dernière analyse sur VirusTotal, le 25 décembre 2026, 1 antivirus sur 69 signalait la ${OLD} (Elastic).` },
  en: { ask: 'Blocked by your antivirus?', get: `Download version ${OLD}`, on: 'Your download is starting', open: 'Open <b>{F}</b> when it’s ready.',
    q: 'Not working?', p: `If your antivirus or browser blocks the file, get version ${OLD}. It’s slightly older, and it works very well.`, btn: `Download ${OLD}`,
    on2: `${OLD} is downloading`, still: 'Still blocked?', help: 'Get help on Discord', keep: 'Keep your antivirus on.', why: 'Why this happens', ok: 'All good, close',
    sec: `<b>We offer two versions.</b> The newest one, and ${OLD} if an antivirus blocks the first. At its last VirusTotal scan, on December 25, 2026, 1 antivirus out of 69 flagged ${OLD} (Elastic).` },
  es: { ask: '¿Tu antivirus lo bloquea?', get: `Descarga la versión ${OLD}`, on: 'Tu descarga está empezando', open: 'Abre <b>{F}</b> cuando esté listo.',
    q: '¿No funciona?', p: `Si tu antivirus o tu navegador bloquea el archivo, usa la versión ${OLD}. Es un poco más antigua y funciona muy bien.`, btn: `Descargar la ${OLD}`,
    on2: `La ${OLD} se está descargando`, still: '¿Sigue bloqueado?', help: 'Pide ayuda en Discord', keep: 'No desactives tu antivirus.', why: 'Por qué ocurre', ok: 'Todo bien, cerrar',
    sec: `<b>Ofrecemos dos versiones.</b> La más reciente, y la ${OLD} si un antivirus bloquea la primera. En su último análisis en VirusTotal, el 25 de diciembre de 2026, 1 antivirus de 69 señalaba la ${OLD} (Elastic).` },
  it: { ask: 'Il tuo antivirus lo blocca?', get: `Scarica la versione ${OLD}`, on: 'Il download sta iniziando', open: 'Apri <b>{F}</b> quando è pronto.',
    q: 'Non funziona?', p: `Se l’antivirus o il browser blocca il file, prendi la versione ${OLD}. È un po’ più vecchia e funziona molto bene.`, btn: `Scarica la ${OLD}`,
    on2: `La ${OLD} è in download`, still: 'Ancora bloccato?', help: 'Chiedi aiuto su Discord', keep: 'Tieni acceso l’antivirus.', why: 'Perché succede', ok: 'Tutto a posto, chiudi',
    sec: `<b>Proponiamo due versioni.</b> La più recente, e la ${OLD} se un antivirus blocca la prima. Nell’ultima analisi su VirusTotal, il 25 dicembre 2026, 1 antivirus su 69 segnalava la ${OLD} (Elastic).` },
  de: { ask: 'Dein Virenschutz blockiert?', get: `Lade Version ${OLD}`, on: 'Dein Download startet', open: 'Öffne <b>{F}</b>, sobald die Datei fertig ist.',
    q: 'Klappt es nicht?', p: `Wenn dein Virenschutz oder Browser die Datei blockiert, nimm Version ${OLD}. Sie ist etwas älter und läuft sehr gut.`, btn: `${OLD} herunterladen`,
    on2: `${OLD} wird geladen`, still: 'Immer noch blockiert?', help: 'Hol dir Hilfe auf Discord', keep: 'Lass deinen Virenschutz an.', why: 'Warum das passiert', ok: 'Alles gut, schließen',
    sec: `<b>Wir bieten zwei Versionen an.</b> Die neueste, und ${OLD}, falls ein Virenschutz die erste blockiert. Beim letzten Scan auf VirusTotal am 25. Dezember 2026 meldete 1 von 69 Virenscannern die ${OLD} (Elastic).` },
  zh: { ask: '被杀毒软件拦截了？', get: `下载 ${OLD} 版本`, on: '下载即将开始', open: '下载完成后打开 <b>{F}</b>。',
    q: '无法下载或安装？', p: `如果杀毒软件或浏览器拦截了文件，请使用 ${OLD} 版本。它稍旧一些，但运行得很好。`, btn: `下载 ${OLD}`,
    on2: `正在下载 ${OLD}`, still: '仍然被拦截？', help: '到 Discord 寻求帮助', keep: '请不要关闭杀毒软件。', why: '了解原因', ok: '没问题，关闭',
    sec: `<b>我们提供两个版本。</b>一个是最新版；如果杀毒软件拦截了它，可以使用 ${OLD}。在 2026 年 12 月 25 日的最近一次 VirusTotal 扫描中，69 款杀毒软件里有 1 款提示了 ${OLD}（Elastic）。` },
  ru: { ask: `Антивирус блокирует?`, get: `Скачай версию ${OLD}`, on: `Загрузка начинается`, open: `Когда файл <b>{F}</b> загрузится, открой его.`, q: `Не получается?`, p: `Если антивирус или браузер блокирует файл, возьми версию ${OLD}. Она немного старше и отлично работает.`, btn: `Скачать ${OLD}`, on2: `${OLD} загружается`, still: `Всё ещё блокирует?`, help: `Попроси помощи в Discord`, keep: `Не выключай антивирус.`, why: `Почему так бывает`, ok: `Всё хорошо, закрыть`, sec: `<b>Мы предлагаем две версии.</b> Самую новую и ${OLD}, если антивирус блокирует первую. При последней проверке на VirusTotal 25 декабря 2026 года 1 антивирус из 69 отмечал ${OLD} (Elastic).` },
  pl: { ask: `Antywirus blokuje?`, get: `Pobierz wersję ${OLD}`, on: `Pobieranie się rozpoczyna`, open: `Otwórz <b>{F}</b>, gdy będzie gotowy.`, q: `Nie działa?`, p: `Jeśli antywirus lub przeglądarka blokuje plik, weź wersję ${OLD}. Jest trochę starsza i działa bardzo dobrze.`, btn: `Pobierz ${OLD}`, on2: `${OLD} się pobiera`, still: `Nadal zablokowane?`, help: `Poproś o pomoc na Discordzie`, keep: `Nie wyłączaj antywirusa.`, why: `Dlaczego tak się dzieje`, ok: `Wszystko dobrze, zamknij`, sec: `<b>Oferujemy dwie wersje.</b> Najnowszą oraz ${OLD}, jeśli antywirus blokuje pierwszą. Podczas ostatniego skanu w VirusTotal, 25 grudnia 2026, 1 z 69 antywirusów zgłaszał ${OLD} (Elastic).` },
  tr: { ask: `Antivirüsün engelliyor mu?`, get: `${OLD} sürümünü indir`, on: `İndirmen başlıyor`, open: `Hazır olunca <b>{F}</b> dosyasını aç.`, q: `Çalışmıyor mu?`, p: `Antivirüsün ya da tarayıcın dosyayı engellerse ${OLD} sürümünü al. Biraz daha eski ve çok iyi çalışıyor.`, btn: `${OLD} sürümünü indir`, on2: `${OLD} indiriliyor`, still: `Hâlâ engelleniyor mu?`, help: `Discord’da yardım iste`, keep: `Antivirüsünü açık tut.`, why: `Neden oluyor`, ok: `Sorun yok, kapat`, sec: `<b>İki sürüm sunuyoruz.</b> En yenisi ve antivirüs onu engellerse ${OLD}. 25 Aralık 2026’daki son VirusTotal taramasında 69 antivirüsten 1’i ${OLD} için uyarı verdi (Elastic).` },
};
const gap = (l) => (l === 'zh' ? '' : ' ');
const GET = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4v11m-4.500-4.500L12 15l4.500-4.500M5 19.500h14"/></svg>'.replace(/500/g, '5');
const SHIELD = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.8 4 6v5.600c0 4.800 3.400 8.500 8 9.600 4.600-1.100 8-4.800 8-9.600V6z"/><path d="M12 8.200v4.300M12 15.900h.01"/></svg>'.replace(/(\.\d)00/g, '$1');

/** Sous les boutons du haut de la page */
const line = (l) => { const t = T[l]; return `<p class="old-line"><a href="${URL}" data-dl="old">${SHIELD}<span><b>${t.ask}</b> <u>${t.get}</u></span></a></p>`; };
/** À la fin d'une phrase (étapes, questions, alerte Windows) */
const phrase = (l) => { const t = T[l]; return `${gap(l)}<b>${t.ask}</b>${gap(l)}<a href="${URL}" data-dl="old">${t.get}</a>${l === 'zh' ? '。' : '.'}`; };

const box = (l, file, security) => {
  const t = T[l], f = (n) => t.open.replace('{F}', n);
  return `<dialog class="old" id="old" aria-labelledby="old-t">
  <div class="old-a"><p class="old-ico" aria-hidden="true">${GET}</p><h3 id="old-t" tabindex="-1">${t.on}</h3><p>${f(file)}</p></div>
  <div class="old-b"><p class="old-q">${SHIELD}<b>${t.q}</b></p><p>${t.p}</p><a class="old-go" href="${URL}">${GET}<span>${t.btn}</span></a></div>
  <div class="old-c"><p><b>${t.still}</b> <a href="https://discord.gg/MRhg8Vqnat" target="_blank" rel="noopener">${t.help}</a></p></div>
  <p class="old-n">${t.keep}${gap(l)}<a href="/${security}">${t.why}</a></p>
  <button type="button" class="old-x">${t.ok}</button>
</dialog>
<script>
(() => {
  const d = document.getElementById('old'), h = document.getElementById('old-t'), p = h.nextElementSibling;
  if (document.documentElement.classList.contains('phone')) return;
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches, ease = 'cubic-bezier(0.22, 1, 0.36, 1)';
  const first = [h.textContent, p.innerHTML], second = ${JSON.stringify([t.on2, f(FILE)])};
  const say = (old) => { d.classList.toggle('got', old); [h.textContent, p.innerHTML] = old ? second : first; };
  let out = null;
  const show = (old) => {
    if (out) { out.onfinish = null; out.cancel(); out = null; }
    say(old);
    if (d.open) return;
    d.showModal(); h.focus({ preventScroll: true });
    if (!calm) d.animate([{ opacity: 0, transform: 'translateY(18px) scale(0.96)' }, { opacity: 1, transform: 'none' }], { duration: 420, easing: ease });
  };
  const shut = () => {
    if (out || !d.open) return;
    if (calm) return d.close();
    d.classList.add('out');
    out = d.animate([{ opacity: 1, transform: 'none' }, { opacity: 0, transform: 'translateY(10px) scale(0.97)' }], { duration: 200, easing: 'ease', fill: 'forwards' });
    out.onfinish = () => { d.close(); d.classList.remove('out'); out.cancel(); out = null; };
  };
  document.addEventListener('click', (e) => { const a = e.target.closest('[data-dl]'); if (a) { d.classList.remove('out'); show(a.dataset.dl === 'old'); } });
  d.querySelector('.old-go').addEventListener('click', () => {
    if (calm) return say(true);
    d.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 140, easing: 'ease' }).onfinish = () => { say(true); h.focus({ preventScroll: true }); d.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 260, easing: ease }); };
  });
  d.querySelector('.old-x').addEventListener('click', shut);
  d.addEventListener('click', (e) => { if (e.target === d) { const r = d.getBoundingClientRect(); if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) shut(); } });
  d.addEventListener('cancel', (e) => { e.preventDefault(); shut(); });
})();
</script>
`;
};

exports.OLD = OLD;
exports.sec = (l) => T[l].sec;
exports.apply = (h, l, ver, file, security) => {
  const on = ver !== OLD;
  h = h.replace(/\{\{OLDLINE\}\}/g, () => (on ? line(l) : '')).replace(/\{\{OLDTEXT\}\}/g, () => (on ? phrase(l) : ''));
  return on ? h.replace('</body>', () => box(l, file, security) + '</body>') : h;
};
