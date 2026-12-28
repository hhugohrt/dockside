// Mesure d'audience sans cookie (compteurs agrégés par jour, rien de personnel)
(function(){var T='https://grwoth-avis.netlify.app/api/track',L=(document.documentElement.lang||'en').slice(0,2),q=new URLSearchParams(location.search),V=(q.get('via')||'').toLowerCase().replace(/[^a-z0-9-]/g,'').slice(0,24);function s(t){try{var b=JSON.stringify({t:t,p:location.pathname,l:L,r:document.referrer,s:q.get('ref')||q.get('utm_source')||V&&'lien '+V||'',a:V||undefined});if(!(navigator.sendBeacon&&navigator.sendBeacon(T,new Blob([b],{type:'text/plain'}))))fetch(T,{method:'POST',body:b,keepalive:true,mode:'no-cors'})}catch(e){}}if(!/^(localhost|127\.)/.test(location.hostname)){s('view');document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('[data-dl]');if(a)s('dl')},true)}if(V)document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('a[href]');if(a&&a.origin===location.origin&&!a.download&&a.search.indexOf('via=')<0){var u=new URL(a.href);u.searchParams.set('via',V);a.href=u.href}},true)})();

// ---------- Langue : une vraie page par langue (/, /fr/, /es/, /it/, /de/, /zh/, /ru/, /pl/, /tr/) ----------
const LANG = (document.documentElement.lang || 'en').slice(0, 2);
const LOCALE = { en: 'en-US', fr: 'fr-FR', es: 'es-ES', it: 'it-IT', de: 'de-DE', zh: 'zh-CN', ru: 'ru-RU', pl: 'pl-PL', tr: 'tr-TR' }[LANG] || 'en-US';
const UI = {
  review: { en: ['review', 'reviews'], fr: ['avis', 'avis'], es: ['reseña', 'reseñas'], it: ['recensione', 'recensioni'], de: ['Bewertung', 'Bewertungen'], zh: ['条评价', '条评价'], ru: ['отзыв', 'отзыва', 'отзывов'], pl: ['opinia', 'opinie', 'opinii'], tr: ['yorum', 'yorum'] },
  replyBy: { en: 'Reply from Grwoth', fr: 'Réponse de Grwoth', es: 'Respuesta de Grwoth', it: 'Risposta di Grwoth', de: 'Antwort von Grwoth', zh: 'Grwoth 回复', ru: 'Ответ от Grwoth', pl: 'Odpowiedź Grwoth', tr: 'Grwoth’un yanıtı' },
  sending: { en: 'Sending…', fr: 'Envoi…', es: 'Enviando…', it: 'Invio…', de: 'Wird gesendet…', zh: '发送中…', ru: 'Отправка…', pl: 'Wysyłanie…', tr: 'Gönderiliyor…' },
  ok: { en: 'Thanks! Your review is live.', fr: 'Merci ! Ton avis est en ligne.', es: '¡Gracias! Tu reseña ya está publicada.', it: 'Grazie! La tua recensione è online.', de: 'Danke! Deine Bewertung ist online.', zh: '谢谢！你的评价已发布。', ru: 'Спасибо! Твой отзыв опубликован.', pl: 'Dziękujemy! Twoja opinia jest już widoczna.', tr: 'Teşekkürler! Yorumun yayında.' },
  links: { en: 'Links are not allowed in reviews.', fr: 'Les liens ne sont pas autorisés dans les avis.', es: 'No se permiten enlaces en las reseñas.', it: 'I link non sono ammessi nelle recensioni.', de: 'Links sind in Bewertungen nicht erlaubt.', zh: '评价中不能包含链接。', ru: 'Ссылки в отзывах запрещены.', pl: 'Linki w opiniach są niedozwolone.', tr: 'Yorumlarda bağlantıya izin verilmiyor.' },
  wait: { en: 'You just posted a review. Try again in a minute.', fr: 'Tu viens de publier un avis. Réessaie dans une minute.', es: 'Acabas de publicar una reseña. Inténtalo en un minuto.', it: 'Hai appena pubblicato una recensione. Riprova tra un minuto.', de: 'Du hast gerade bewertet. Versuch es in einer Minute erneut.', zh: '你刚发布过评价，请一分钟后再试。', ru: 'Отзыв уже отправлен. Попробуй через минуту.', pl: 'Twoja opinia została właśnie dodana. Spróbuj za minutę.', tr: 'Az önce yorum yaptın. Bir dakika sonra tekrar dene.' },
  text: { en: 'Write a few words.', fr: 'Écris quelques mots.', es: 'Escribe unas palabras.', it: 'Scrivi qualche parola.', de: 'Schreib ein paar Worte.', zh: '请写几句话。', ru: 'Напиши пару слов.', pl: 'Napisz kilka słów.', tr: 'Birkaç kelime yaz.' },
  err: { en: 'Something went wrong. Try again.', fr: 'Un problème est survenu. Réessaie.', es: 'Algo salió mal. Inténtalo de nuevo.', it: 'Si è verificato un problema. Riprova.', de: 'Etwas ist schiefgelaufen. Versuch es erneut.', zh: '出了点问题，请重试。', ru: 'Что-то пошло не так. Попробуй ещё раз.', pl: 'Coś poszło nie tak. Spróbuj ponownie.', tr: 'Bir sorun oluştu. Tekrar dene.' },
  prev: { en: 'Previous', fr: 'Précédent', es: 'Anterior', it: 'Precedente', de: 'Zurück', zh: '上一张', ru: 'Назад', pl: 'Poprzedni', tr: 'Önceki' },
  next: { en: 'Next', fr: 'Suivant', es: 'Siguiente', it: 'Successivo', de: 'Weiter', zh: '下一张', ru: 'Вперёд', pl: 'Następny', tr: 'Sonraki' },
  close: { en: 'Close', fr: 'Fermer', es: 'Cerrar', it: 'Chiudi', de: 'Schließen', zh: '关闭', ru: 'Закрыть', pl: 'Zamknij', tr: 'Kapat' },
  net: { en: 'Connection problem. Try again.', fr: 'Problème de connexion. Réessaie.', es: 'Problema de conexión. Inténtalo de nuevo.', it: 'Problema di connessione. Riprova.', de: 'Verbindungsproblem. Versuch es erneut.', zh: '网络问题，请重试。', ru: 'Проблема с подключением. Попробуй ещё раз.', pl: 'Problem z połączeniem. Spróbuj ponownie.', tr: 'Bağlantı sorunu. Tekrar dene.' },
};
const t = (k) => UI[k][LANG] || UI[k].en;
// Choix de langue : mémorisé ; à la première visite de l'accueil anglais, on propose la langue du navigateur
for (const a of document.querySelectorAll('[data-setlang]')) a.addEventListener('click', () => { try { localStorage.setItem('lang', a.dataset.setlang); } catch {} });
(() => {
  if (LANG !== 'en' || !/^\/(index\.html)?$/.test(location.pathname)) return;
  let saved = null;
  try { saved = localStorage.getItem('lang'); } catch {}
  if (saved === 'en') return;
  const nav = (saved || (navigator.languages && navigator.languages[0]) || navigator.language || '').slice(0, 2).toLowerCase();
  if (['fr', 'es', 'it', 'de', 'zh', 'ru', 'pl', 'tr'].includes(nav)) location.replace('/' + nav + '/' + location.search + location.hash);
})();
// Menu des langues
const langMenu = document.querySelector('.lang-menu');
if (langMenu) document.addEventListener('click', (e) => { if (!langMenu.contains(e.target)) langMenu.open = false; });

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
      t.innerHTML = '<img src="/g-white.png" alt="">';
    } else if (BRANDS[id]) {
      const br = BRANDS[id];
      t.className = 'tile';
      t.style.setProperty('--bg-t', br.bg);
      t.innerHTML = `<svg viewBox="0 0 24 24"><path fill="${br.fg}" d="${br.d}"/></svg>`;
    } else {
      t.className = 'tile png';
      t.innerHTML = `<img src="/icons/${id}.png?v=1797099066" alt="">`;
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

const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

// Dock : la formule de l'app (dock.rs) — base 46, agrandissement 1,55, portée 3,1 icônes, ancré sous la souris
function gDock(dock, width, sees = () => true, tips = () => true) {
  const plate = dock.querySelector('.es-plate'), tip = dock.querySelector('.es-tip');
  const items = [...dock.children].filter((n) => n !== plate && n !== tip).map((el) => ({ el, sep: el.classList.contains('es-sep'), g: el.hidden ? 0 : 1 }));
  let mx = null, over = false, amp = 0, frame = 0, at = 0;
  const curve = (d, reach) => (d >= reach ? 0 : (Math.cos((Math.PI * d) / reach) + 1) / 2);
  const layout = () => {
    const w = width(), on = items.filter((i) => !i.el.hidden && sees(i));
    const seps = on.filter((i) => i.sep).length;
    const b = Math.min(46, Math.floor((w - 24) / (on.length - seps + seps * 0.3 + (on.length - 1) * 0.22 + 0.34)));
    const big = Math.round(b * 1.55), pad = Math.round(b * 0.17), padV = Math.round(b * 0.25), gap = Math.round(b * 0.22), sw = Math.round(b * 0.3), reach = b * 3.1;
    let x = 0;
    for (const i of on) { i.rx = x; i.rw = (i.sep ? sw : b) * i.g; x += i.rw + gap * i.g; }
    const restW = x - gap, rest0 = w / 2 - restW / 2;
    let y = 0;
    for (const i of on) {
      i.s = i.sep ? i.rw : i.rw + (mx === null ? 0 : (big - b) * curve(Math.abs(mx - (rest0 + i.rx + b / 2)), reach) * amp * i.g);
      i.at = y; y += i.s + gap * i.g;
    }
    const total = y - gap;
    let o = w / 2 - total / 2;
    if (mx !== null && amp > 0.001) { // le point sous la souris reste sous la souris
      const u = mx - rest0;
      let m = u;
      if (u >= restW) m = total + (u - restW);
      else if (u > 0) { const i = on.find((k) => u >= k.rx && u < k.rx + k.rw + gap * k.g) || on[on.length - 1]; m = i.at + Math.min(1, (u - i.rx) / (i.rw + gap * i.g)) * (i.s + gap * i.g); }
      o = mx - m;
    }
    let hit = null;
    for (const i of on) {
      i.el.style.setProperty('--x', (o + i.at + (i.sep ? i.rw / 2 : 0)).toFixed(2));
      if (i.sep) { i.el.style.setProperty('--g', i.g.toFixed(3)); continue; }
      i.el.style.setProperty('--s', (i.s / 46).toFixed(4));
      if (over && mx !== null && mx >= o + i.at - gap / 2 && mx < o + i.at + i.s + gap / 2) hit = i;
    }
    plate.style.setProperty('--px', (o - pad).toFixed(2));
    plate.style.setProperty('--pw', (total + pad * 2).toFixed(2));
    plate.style.setProperty('--ph', b + padV * 2);
    tip.classList.toggle('on', !!hit && amp > 0.5 && tips());
    if (hit) {
      if (tip.textContent !== hit.el.dataset.n) tip.textContent = hit.el.dataset.n;
      tip.style.setProperty('--x', (o + hit.at + hit.s / 2).toFixed(2));
      tip.style.setProperty('--y', (16 + hit.s + 12).toFixed(2));
    }
  };
  const step = (now) => {
    const dt = Math.min(50, now - at || 16);
    at = now;
    amp += ((over ? 1 : 0) - amp) * (1 - Math.exp(-dt / (over ? 70 : 120)));
    let busy = Math.abs((over ? 1 : 0) - amp) > 0.002;
    if (!busy) amp = over ? 1 : 0;
    for (const i of items) if (!i.el.hidden && i.g < 1) { i.g = Math.min(1, i.g + (1 - i.g) * (1 - Math.exp(-dt / 90)) + 0.002); busy = true; }
    layout();
    frame = busy ? requestAnimationFrame(step) : 0;
  };
  const wake = () => { if (!frame) { at = performance.now(); frame = requestAnimationFrame(step); } };
  return { items, layout, wake, to(x) { over = x !== null; if (over) mx = x; wake(); }, set(x) { mx = x; over = true; amp = 1; layout(); } };
}

// ---------- Fenêtre d'essai : un vrai bureau Grwoth (src/essai.js), mêmes mesures et mêmes courbes que l'app ----------
{
  const es = document.getElementById('es');
  const all = (s) => [...es.querySelectorAll(s)];
  const small = matchMedia('(max-width: 700px)');
  const W = () => (small.matches ? 480 : 1280);
  const text = (k, v, any) => { for (const n of any ? document.querySelectorAll(`[data-es="${k}"]`) : all(`[data-es="${k}"]`)) if (n.textContent !== v) n.textContent = v; };
  const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);
  let used = 0; // dernière action de la personne : la démonstration automatique s'arrête un moment

  // Heure et date en direct, écrites comme dans l'app
  const L = es.dataset.lang;
  const date = (o) => cap(new Intl.DateTimeFormat(L, o).format(new Date()));
  const clock = () => {
    const d = new Date(), hm = String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0');
    text('hm', hm);
    text('bar', small.matches ? hm : date({ weekday: 'short', day: 'numeric', month: 'short' }) + ' ' + hm);
    text('day', date({ weekday: 'long' }), 1);
    text('num', String(d.getDate()), 1);
    text('long', date({ weekday: 'long', day: 'numeric', month: 'long' }));
    es.style.setProperty('--sec', (d.getSeconds() + 1) / 60);
  };
  clock();
  setInterval(clock, 1000);

  // Musique : deux morceaux inventés, partagés par l'île, le widget et l'écran de veille
  const songs = JSON.parse(es.dataset.songs), length = [199, 227], favs = new Set();
  let song = 0, pos = 72;
  const mmss = (s) => Math.floor(s / 60) + ':' + String(Math.floor(s % 60)).padStart(2, '0');
  const seeks = all('.es-seek');
  const music = () => {
    const f = pos / length[song];
    es.dataset.t = song;
    es.toggleAttribute('data-fav', favs.has(song));
    text('song', songs[song]);
    text('cur', mmss(pos));
    text('left', '-' + mmss(length[song] - pos));
    es.style.setProperty('--f', (f * 100).toFixed(2) + '%');
    for (const s of seeks) if (!s.matches(':active')) s.value = f * 1000;
  };
  const play = (on = !es.hasAttribute('data-playing')) => { es.toggleAttribute('data-playing', on); if (on) running('spotify'); };
  const skip = (n) => {
    if (n < 0 && pos > 3) pos = 0; // comme partout : d'abord le début du morceau
    else { song = (song + n + songs.length) % songs.length; pos = 0; }
    music();
  };
  setInterval(() => {
    if (!es.hasAttribute('data-playing')) return;
    pos += 0.25;
    if (pos >= length[song]) skip(1); else music();
  }, 250);
  for (const s of seeks) s.addEventListener('input', () => { pos = (s.value / 1000) * length[song]; music(); });
  for (const s of all('.es-vol')) s.addEventListener('input', () => { s.style.setProperty('--v', s.value + '%'); s.parentNode.querySelector('p span').textContent = s.value + ' %'; });
  music();

  // Île : s'ouvre au survol (ou d'un toucher), se range quand on la quitte
  const isle = document.getElementById('es-isl');
  const lays = { c: isle.querySelector('.es-c'), x: isle.querySelector('.es-x'), m: isle.querySelector('.es-mix') };
  let away = 0, inside = false;
  const show = (i) => {
    clearTimeout(away);
    es.dataset.i = i;
    for (const k in lays) lays[k].inert = k !== i;
  };
  show('c');
  const fold = () => { away = setTimeout(() => { if (isle.querySelector(':active')) fold(); else if (!inside) show('c'); }, 260); };
  isle.addEventListener('pointerenter', (e) => { if (e.pointerType === 'touch') return; inside = true; clearTimeout(away); if (es.dataset.i === 'c') show('x'); });
  isle.addEventListener('pointerleave', (e) => { if (e.pointerType === 'touch') return; inside = false; fold(); });

  // Menu Démarrer : recherche, toutes les apps
  const menu = document.getElementById('es-start'), find = menu.querySelector('input');
  const cards = [...menu.querySelectorAll('.es-grid button')], none = menu.querySelector('.es-none');
  const plain = (s) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
  const filter = () => {
    const q = plain(find.value.trim());
    let first = null;
    for (const c of cards) {
      const ok = !q || plain(c.dataset.n).split(/\s+/).some((w) => w.startsWith(q)) || plain(c.dataset.n).includes(q);
      c.hidden = !ok;
      c.classList.remove('sel');
      if (ok && q && !first) first = c;
    }
    if (first) first.classList.add('sel');
    none.hidden = cards.some((c) => !c.hidden);
    menu.classList.toggle('q', !!q);
    return first;
  };
  const list = (on) => { menu.classList.toggle('all', on); for (const n of menu.querySelectorAll('[data-pinned]')) n.textContent = on ? n.dataset.all : n.dataset.pinned; };
  const start = (on, focus) => {
    if (on) { find.value = ''; filter(); list(false); }
    es.toggleAttribute('data-start', on);
    menu.inert = !on;
    if (on && focus) find.focus({ preventScroll: true });
  };
  find.addEventListener('input', filter);
  find.addEventListener('keydown', (e) => { const f = e.key === 'Enter' && filter(); if (f) f.click(); });

  // Écran de veille : la lune, puis un clic n'importe où pour revenir
  const veil = document.getElementById('es-lock');
  const lock = (on) => { es.toggleAttribute('data-lock', on); veil.inert = !on; };
  veil.addEventListener('click', (e) => { if (!e.target.closest('button, input')) lock(false); });

  // Dock : gDock (plus haut), avec la vraie souris
  const dock = document.getElementById('es-dock');
  const dk = gDock(dock, W, (i) => !(small.matches && i.el.classList.contains('more') && !i.el.classList.contains('shown')), () => !es.hasAttribute('data-start'));
  const { items, layout, wake } = dk;
  const track = (e) => {
    if (e.pointerType === 'touch' || reduce) return;
    const r = es.getBoundingClientRect();
    dk.to(((e.clientX - r.left) / r.width) * W());
  };
  dock.addEventListener('pointermove', track);
  dock.addEventListener('pointerleave', () => dk.to(null));
  function running(id) { // point blanc ; une appli pas épinglée arrive au bout du dock, comme dans l'app
    const i = items.find((k) => k.el.dataset.app === id);
    if (!i) return;
    if (i.el.hidden) { i.el.hidden = false; i.g = 0.02; const s = items.find((k) => k.sep && 'extra' in k.el.dataset); if (s.el.hidden) { s.el.hidden = false; s.g = 0.02; } }
    i.el.classList.add('shown');
    wake();
    setTimeout(() => i.el.classList.add('on'), 320);
  }
  for (const id of ['chrome', 'discord', 'spotify']) dock.querySelector(`[data-app="${id}"]`).classList.add('on');
  small.addEventListener('change', () => { layout(); clock(); });
  layout();

  // Clics
  es.addEventListener('click', (e) => {
    used = Date.now();
    const b = e.target.closest('button');
    const a = b && b.dataset.a, app = b && b.dataset.app;
    if (es.dataset.i !== 'c' && a !== 'mixer' && !isle.contains(e.target)) show('c'); // un clic ailleurs range l'île
    if (a === 'open') show('x');
    else if (a === 'mixer') { show('m'); if (e.detail === 0 || !isle.contains(b)) { inside = false; clearTimeout(away); away = setTimeout(() => { if (!inside) show('c'); }, 6000); } }
    else if (a === 'back') show('x');
    else if (a === 'play') play();
    else if (a === 'prev') skip(-1);
    else if (a === 'next') skip(1);
    else if (a === 'fav') { favs.has(song) ? favs.delete(song) : favs.add(song); music(); }
    else if (a === 'search') { start(!es.hasAttribute('data-start'), true); return; }
    else if (a === 'all') list(!menu.classList.contains('all'));
    else if (a === 'lock') { start(false); show('c'); lock(true); }
    else if (app === 'start') { start(!es.hasAttribute('data-start'), matchMedia('(hover: hover)').matches); return; }
    else if (app && app !== 'trash') running(app);
    else if (b && b.dataset.open) { start(false); running(b.dataset.open); return; }
    if (es.hasAttribute('data-start') && !menu.contains(e.target)) start(false);
  });
  addEventListener('keydown', (e) => { if (e.key === 'Escape') { start(false); lock(false); } });
  document.addEventListener('pointerdown', (e) => { if (!es.contains(e.target)) { start(false); if (es.dataset.i !== 'c') show('c'); } });

  // Widgets : à la souris, on les pose où l'on veut (grille de 8, comme dans l'app)
  for (const w of all('.es-w')) {
    w.addEventListener('pointerdown', (e) => {
      if (e.pointerType !== 'mouse' || e.button || small.matches || e.target.closest('button, input')) return;
      e.preventDefault();
      const k = 1280 / es.clientWidth, x0 = +w.style.getPropertyValue('--x'), y0 = +w.style.getPropertyValue('--y'), cw = w.offsetWidth * k, ch = w.offsetHeight * k;
      const place = (ev, grid) => {
        const x = x0 + (ev.clientX - e.clientX) * k, y = y0 + (ev.clientY - e.clientY) * k, r = (v) => (grid ? Math.round((v - 4) / 8) * 8 + 4 : v);
        w.style.setProperty('--x', Math.min(1280 - cw - 8, Math.max(8, r(x))));
        w.style.setProperty('--y', Math.min(720 - ch - 8, Math.max(34, r(y))));
      };
      const move = (ev) => { used = Date.now(); w.classList.add('held'); place(ev); };
      const up = (ev) => { w.removeEventListener('pointermove', move); if (w.classList.contains('held')) { w.classList.remove('held'); place(ev, true); w.parentNode.insertBefore(w, isle.parentNode.querySelector('.es-bar')); } };
      w.setPointerCapture(e.pointerId);
      w.addEventListener('pointermove', move);
      w.addEventListener('pointerup', up, { once: true });
      w.addEventListener('pointercancel', up, { once: true });
    });
  }

  // Tant qu'on n'y touche pas, l'île s'ouvre et se range toute seule
  let seen = false, hand = false;
  new IntersectionObserver((s) => { seen = s[s.length - 1].isIntersecting; }, { threshold: 0.4 }).observe(es);
  es.addEventListener('pointerenter', (e) => { if (e.pointerType !== 'touch') { hand = true; if (es.dataset.i !== 'c' && !inside) fold(); } });
  es.addEventListener('pointerleave', (e) => { if (e.pointerType !== 'touch') { hand = false; used = Date.now(); } });
  if (!reduce) setInterval(() => {
    if (!seen || hand || Date.now() - used < 9000 || es.hasAttribute('data-start') || es.hasAttribute('data-lock') || es.contains(document.activeElement)) return;
    show(es.dataset.i === 'c' ? 'x' : 'c');
  }, 3400);
}

// ---------- Fonctions en images : le dock, les widgets et l'île bougent quand on les voit ----------
{
  const vis = (el, run, stop) => new IntersectionObserver((s) => (s[s.length - 1].isIntersecting ? run() : stop()), { threshold: 0.35 }).observe(el);
  // Dock : une souris passe sur les icônes, avec la vraie formule d'agrandissement
  const gd = document.getElementById('gv-dock'), cur = gd.querySelector('.gv-cur'), dk = gDock(gd.querySelector('.es-dock'), () => 500);
  dk.layout();
  const place = (x, y, o) => { cur.style.setProperty('--x', x.toFixed(1)); cur.style.setProperty('--y', y.toFixed(1)); cur.style.opacity = o; };
  const PATH = [[0, 425, 160], [0.12, 392, 262], [0.34, 148, 262], [0.44, 148, 262], [0.6, 268, 262], [0.74, 268, 262], [0.88, 425, 160], [1, 425, 160]]; // [moment, x, y]
  const ease = (k) => k * k * (3 - 2 * k);
  let raf = 0, t0 = 0;
  const tick = (now) => {
    const f = ((now - t0) / 6800) % 1, n = PATH.findIndex((p) => p[0] >= f) || 1, a = PATH[n - 1], b = PATH[n], k = ease((f - a[0]) / (b[0] - a[0]));
    const x = a[1] + (b[1] - a[1]) * k, y = a[2] + (b[2] - a[2]) * k;
    place(x, y, 1);
    dk.to(y > 212 ? x : null);
    raf = requestAnimationFrame(tick);
  };
  if (reduce) { dk.set(268); place(268, 262, 1); } else vis(gd, () => { if (!raf) { t0 = performance.now(); raf = requestAnimationFrame(tick); } }, () => { cancelAnimationFrame(raf); raf = 0; dk.to(null); });
  // Widgets : la scène est en CSS, on l'arrête hors de l'écran
  const gw = document.getElementById('gv-widgets');
  if (!reduce) vis(gw, () => gw.classList.add('go'), () => gw.classList.remove('go'));
  // Île : rangée, musique, son, musique
  const gi = document.getElementById('gv-ile'), LOOP = ['c', 'x', 'm', 'x'];
  let step = 0, beat = 0;
  if (reduce) gi.dataset.i = 'x';
  else vis(gi, () => { if (!beat) { gi.dataset.i = LOOP[(step = 1)]; beat = setInterval(() => { gi.dataset.i = LOOP[(step = (step + 1) % 4)]; }, 2300); } }, () => { clearInterval(beat); beat = 0; gi.dataset.i = 'c'; });
}

// ---------- Avant / après : la barre suit le doigt, la souris ou les flèches du clavier ----------
{
  const ba = document.getElementById('ba'), input = ba.querySelector('input');
  let p = 50, goal = 50, raf = 0;
  const draw = () => { ba.style.setProperty('--p', p.toFixed(2) + '%'); ba.classList.toggle('no-l', p < 14); ba.classList.toggle('no-r', p > 86); };
  const run = () => { p += (goal - p) * 0.28; if (Math.abs(goal - p) < 0.05) p = goal; draw(); raf = p === goal ? 0 : requestAnimationFrame(run); };
  const to = (v) => { goal = v; if (reduce) { p = v; draw(); } else if (!raf) raf = requestAnimationFrame(run); };
  input.addEventListener('input', () => { ba.classList.add('used'); to(+input.value); });
  draw();
  // Première apparition : la barre part de la droite et découvre Grwoth
  if (!reduce) {
    p = goal = 92; draw();
    const seen = new IntersectionObserver((s) => {
      if (!s[s.length - 1].isIntersecting) return;
      seen.disconnect();
      setTimeout(() => {
        const t0 = performance.now();
        const glide = (now) => {
          if (ba.classList.contains('used')) return;
          const k = Math.min(1, Math.max(0, now - t0) / 1500), e = 1 - (1 - k) ** 4;
          p = goal = 92 - 42 * e; draw();
          if (k < 1) requestAnimationFrame(glide);
        };
        requestAnimationFrame(glide);
      }, 450);
    }, { threshold: 0.45 });
    seen.observe(ba);
  }
}

// ---------- « Tout ce qu'il faut » : sur téléphone, quatre cartes puis le reste à la demande ----------
{
  const grid = document.getElementById('more-grid'), btn = document.getElementById('more-all');
  let anim = null;
  btn.addEventListener('click', () => {
    const open = btn.getAttribute('aria-expanded') !== 'true', h0 = grid.offsetHeight;
    btn.setAttribute('aria-expanded', open);
    if (anim) anim.cancel();
    grid.classList.toggle('all', open);
    if (reduce) return;
    const h1 = grid.offsetHeight, extra = [...grid.children].slice(4);
    grid.classList.add('all'); // les cartes restent dessinées pendant la fermeture
    grid.style.overflow = 'hidden';
    extra.forEach((c, i) => c.animate(open ? [{ opacity: 0, transform: 'translateY(14px)' }, { opacity: 1, transform: 'none' }] : [{ opacity: 1 }, { opacity: 0 }], open ? { duration: 420, delay: i * 45, easing: 'ease-out', fill: 'backwards' } : { duration: 260, fill: 'forwards' }));
    anim = grid.animate({ height: [h0 + 'px', h1 + 'px'] }, { duration: 520, easing: 'cubic-bezier(0.45, 0, 0.2, 1)' });
    anim.onfinish = anim.oncancel = () => { grid.style.overflow = ''; grid.classList.toggle('all', btn.getAttribute('aria-expanded') === 'true'); for (const c of extra) for (const a of c.getAnimations()) a.cancel(); };
    if (!open) { const top = grid.getBoundingClientRect().top; if (top < 80) scrollBy({ top: top - 120, behavior: 'smooth' }); }
  });
}

// ---------- Apparition au défilement ----------
const io = new IntersectionObserver((es) => {
  for (const e of es) if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
}, { threshold: 0.12 });
for (const el of document.querySelectorAll('.gcard, .details > div, .steps li, .faq details, .final-card, .screen, .ba, h2, .kicker')) {
  el.classList.add('reveal');
  io.observe(el);
}

// ---------- FAQ : ouverture et fermeture en douceur ----------
const FAQ_MS = 700;
const FAQ_EASE = 'cubic-bezier(0.45, 0, 0.2, 1)';
for (const det of document.querySelectorAll('.faq details, .ss-note')) {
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
      const end = det.offsetHeight; // hauteur naturelle, une fois ouvert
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

// ---------- Bureaux des utilisateurs : on fait défiler sans fin, un clic agrandit ----------
(() => {
  const track = document.getElementById('desk-track'), count = document.getElementById('desk-n');
  const prev = document.getElementById('desk-prev'), next = document.getElementById('desk-next');
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const real = [...track.children], N = real.length;
  // Boucle : la même suite avant et après. Une fois arrêté, on revient au même bureau dans la suite du milieu, sans que ça se voie
  const copy = () => real.map((d) => { const c = d.cloneNode(true); c.tabIndex = -1; c.setAttribute('aria-hidden', 'true'); c.querySelector('img').alt = ''; return c; });
  track.prepend(...copy());
  track.append(...copy());
  const desks = [...track.children];
  let at = -1, aim = null, touch = false, near = false, glide = 0, pos = 0, last = 0, idle = 0, wait = 0;
  const middle = (d) => d.offsetLeft + d.offsetWidth / 2 - track.clientWidth / 2;
  function mark() {
    let best = 0;
    desks.forEach((d, i) => { if (Math.abs(middle(d) - track.scrollLeft) < Math.abs(middle(desks[best]) - track.scrollLeft)) best = i; });
    if (best === at) return;
    at = best;
    desks.forEach((d, i) => {
      d.classList.toggle('on', i === at);
      // Les voisins, dans les trois suites : déjà chargés quand on y arrive
      const far = Math.abs((i - at) % N);
      if (near && Math.min(far, N - far) < 3) d.querySelector('img').loading = 'eager';
    });
    count.textContent = (at % N) + 1 + ' / ' + N;
  }
  // Saut d'une suite entière : même image au même endroit, sans transition
  function hop(n) {
    track.classList.add('still');
    const w = n * (middle(desks[N]) - middle(desks[0]));
    if (aim !== null) { aim += n * N; pos += w; }
    track.scrollLeft += w;
    mark();
    void track.offsetWidth;
    track.classList.remove('still');
  }
  function settle() {
    if (touch || aim !== null) return;
    if (at < N) hop(1); else if (at >= 2 * N) hop(-1);
    track.style.scrollSnapType = '';
  }
  function stop() { cancelAnimationFrame(glide); glide = 0; aim = null; }
  // Notre propre glissement : il part tout de suite et suit les clics rapides, là où celui du navigateur repart de zéro à chaque clic
  function slide(now) {
    const to = middle(desks[aim]);
    pos += (to - pos) * (1 - Math.exp(-Math.min(200, now - last) / 115));
    last = now;
    if (Math.abs(to - pos) < 0.6) { track.scrollLeft = to; stop(); mark(); settle(); return; }
    track.scrollLeft = pos;
    glide = requestAnimationFrame(slide);
  }
  function go(i) {
    if (aim === null) pos = track.scrollLeft;
    aim = i;
    track.style.scrollSnapType = 'none';
    if (aim < 2) hop(1); else if (aim > 3 * N - 3) hop(-1);
    if (calm) { center(aim); aim = null; settle(); return; }
    if (!glide) { last = performance.now(); glide = requestAnimationFrame(slide); }
  }
  const move = (n) => go((aim === null ? at : aim) + n);
  const center = (i) => { track.classList.add('still'); track.scrollLeft = middle(desks[i]); mark(); void track.offsetWidth; track.classList.remove('still'); };
  track.addEventListener('scroll', () => {
    if (!wait) wait = requestAnimationFrame(() => { wait = 0; mark(); });
    clearTimeout(idle);
    idle = setTimeout(settle, 160);
  }, { passive: true });
  track.addEventListener('touchstart', () => { touch = true; stop(); track.style.scrollSnapType = ''; }, { passive: true });
  track.addEventListener('wheel', () => { if (aim !== null) { stop(); track.style.scrollSnapType = ''; } }, { passive: true });
  for (const e of ['touchend', 'touchcancel']) track.addEventListener(e, () => { touch = false; clearTimeout(idle); idle = setTimeout(settle, 160); }, { passive: true });
  addEventListener('resize', () => { stop(); center(at); });
  prev.addEventListener('click', () => move(-1));
  next.addEventListener('click', () => move(1));
  center(N);
  // Rien n'est chargé d'avance tant que la section est loin
  new IntersectionObserver((s, o) => { if (s.some((x) => x.isIntersecting)) { o.disconnect(); near = true; at = -1; mark(); } }, { rootMargin: '900px 0px' }).observe(track);

  // En grand : par-dessus la page, avec les flèches du clavier aussi
  const view = document.getElementById('desk-view'), pan = view.querySelector('.desk-pan'), img = pan.querySelector('img');
  const bPrev = view.querySelector('.prev'), bNext = view.querySelector('.next'), bClose = view.querySelector('.desk-close');
  for (const [b, k] of [[prev, 'prev'], [next, 'next'], [bPrev, 'prev'], [bNext, 'next'], [bClose, 'close']]) b.setAttribute('aria-label', t(k));
  let big = 0;
  function put(i, way) {
    big = i;
    const s = real[i].querySelector('img');
    img.width = s.getAttribute('width'); img.height = s.getAttribute('height');
    img.src = '/desks/' + (i + 1) + '.webp'; img.alt = s.alt;
    img.style.backgroundImage = 'url("' + (s.currentSrc || s.src) + '")';
    pan.scrollLeft = 0;
    if (!calm) img.animate(way ? [{ opacity: 0, transform: 'translateX(' + way * 40 + 'px)' }, { opacity: 1, transform: 'none' }] : [{ opacity: 0, transform: 'scale(0.94)' }, { opacity: 1, transform: 'none' }], { duration: 380, easing: 'cubic-bezier(0.22, 1, 0.36, 1)' });
  }
  const step = (n) => put((big + n + N) % N, n);
  let leaving = false;
  function shut() {
    if (leaving) return;
    leaving = true;
    const end = () => { leaving = false; view.close(); document.documentElement.classList.remove('desk-open'); stop(); center(N + big); real[big].focus({ preventScroll: true }); };
    if (calm) return end();
    view.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 220, easing: 'ease', fill: 'forwards' }).onfinish = (e) => { end(); e.target.cancel(); };
    img.animate([{ transform: 'none' }, { transform: 'scale(0.96)' }], { duration: 220, easing: 'ease' });
  }
  desks.forEach((d, i) => d.addEventListener('click', () => {
    if (i !== at) return go(i);
    view.showModal();
    document.documentElement.classList.add('desk-open');
    if (!calm) view.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 260, easing: 'ease' });
    put(i % N, 0);
  }));
  bPrev.addEventListener('click', () => step(-1));
  bNext.addEventListener('click', () => step(1));
  bClose.addEventListener('click', shut);
  view.addEventListener('click', (e) => { if (e.target === view || e.target === pan) shut(); });
  view.addEventListener('cancel', (e) => { e.preventDefault(); shut(); });
  view.addEventListener('keydown', (e) => { if (e.key === 'ArrowLeft') step(-1); else if (e.key === 'ArrowRight') step(1); });
})();

// ---------- Écran de veille : ouvrir et fermer les paroles ----------
(() => {
  const box = document.getElementById('vl'), lyr = document.getElementById('vl-lyr');
  const [music, lyrics] = box.querySelectorAll('img');
  let words = false;
  const load = () => { if (lyrics.dataset.src) { lyrics.srcset = lyrics.dataset.set; lyrics.src = lyrics.dataset.src; delete lyrics.dataset.src; } };
  async function flip() {
    const want = words = !words;
    lyr.setAttribute('aria-pressed', want);
    load();
    // On attend l'image : jamais de fondu vers du vide
    await (want ? lyrics : music).decode().catch(() => {});
    if (want !== words) return;
    for (const [i, on] of [[music, !want], [lyrics, want]]) { i.classList.toggle('on', on); if (on) i.removeAttribute('aria-hidden'); else i.setAttribute('aria-hidden', 'true'); }
  }
  lyr.addEventListener('click', flip);
  box.addEventListener('click', flip);
  new IntersectionObserver((s, o) => { if (s.some((x) => x.isIntersecting)) { o.disconnect(); load(); } }, { rootMargin: '500px 0px' }).observe(box);
})();

// ---------- Envoi vers le téléphone : une seule horloge, l'étape se déduit du temps ----------
(() => {
  const box = document.getElementById('sd'), play = box.querySelector('.sd-play');
  const steps = [...document.querySelectorAll('.sd-steps button')];
  // Début de chaque étape de l'illustration (ms), puis fin de la boucle
  const AT = [0, 950, 3000, 4800, 6500, 9300, 13200];
  // Les trois étapes écrites : 1-2, 3-4, 5-6
  const PART = [0, AT[2], AT[4], AT[6]];
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let t = 0, last = 0, raf = 0, seen = false, on = !still;
  function show() {
    let p = 6;
    while (p > 1 && t < AT[p - 1]) p--;
    if (box.dataset.p !== String(p)) box.dataset.p = p;
    const k = t < PART[1] ? 0 : t < PART[2] ? 1 : 2;
    steps.forEach((b, i) => {
      if ((i === k) !== b.hasAttribute('aria-current')) b.toggleAttribute('aria-current', i === k);
      if (i === k) b.style.setProperty('--w', still ? 1 : ((t - PART[k]) / (PART[k + 1] - PART[k])).toFixed(4));
    });
  }
  function tick(now) {
    // Onglet revenu au premier plan : on reprend où on en était
    t += Math.min(now - last, 100);
    last = now;
    if (t >= AT[6]) t = 0;
    show();
    raf = requestAnimationFrame(tick);
  }
  function run() {
    const go = on && seen;
    if (go && !raf) { last = performance.now(); raf = requestAnimationFrame(tick); }
    if (!go && raf) { cancelAnimationFrame(raf); raf = 0; }
  }
  steps.forEach((b, i) => b.addEventListener('click', () => {
    // Sans animation : on montre directement la fin de l'étape
    t = still || !on ? [AT[1], AT[3], AT[5]][i] : PART[i];
    show();
  }));
  play.addEventListener('click', () => {
    on = !on;
    play.classList.toggle('off', !on);
    play.setAttribute('aria-label', on ? box.dataset.pause : box.dataset.play);
    run();
  });
  if (still) { t = AT[4]; show(); return; }
  play.hidden = false;
  show();
  box.classList.add('live');
  new IntersectionObserver((s) => { seen = s[s.length - 1].isIntersecting; run(); }, { threshold: 0.3 }).observe(box.querySelector('.sd-stage'));
})();

// ---------- Avis : donnés depuis l'app (un par PC), affichés ici ----------
(() => {
  const API = 'https://grwoth-avis.netlify.app/api/reviews';
  const grid = document.getElementById('rev-grid');
  const empty = document.getElementById('rev-empty');
  const sum = document.getElementById('rev-sum');
  const more = document.getElementById('rev-more');
  // Quelques avis d'abord, la suite avec « Voir plus » (6 et 12 : lignes pleines sur 2 ou 3 colonnes)
  let shown = matchMedia('(max-width: 560px)').matches ? 3 : 6;
  const starsHtml = (n) => '<span class="stars">' + '★'.repeat(n) + '<span class="off">' + '★'.repeat(5 - n) + '</span></span>';
  let reviews = [];
  window.renderReviews = () => {
    for (const c of grid.querySelectorAll('.rev-card')) c.remove();
    empty.hidden = reviews.length > 0;
    sum.hidden = !reviews.length;
    if (!reviews.length) return;
    const avg = reviews.reduce((a, r) => a + r.rating, 0) / reviews.length;
    sum.innerHTML = '<b>' + avg.toFixed(1).replace('.', ['fr', 'es', 'it', 'de', 'ru', 'pl', 'tr'].includes(LANG) ? ',' : '.') + '</b>' + starsHtml(Math.round(avg)) +
      '<span>' + reviews.length + ' ' + t('review')[t('review').length > 2 ? { one: 0, few: 1 }[new Intl.PluralRules(LANG).select(reviews.length)] ?? 2 : reviews.length > 1 ? 1 : 0] + '</span>';
    addCards(0);
  };
  function addCards(from) {
    more.hidden = reviews.length <= shown;
    reviews.slice(from, shown).forEach((r, i) => {
      const card = document.createElement('article');
      card.className = 'rev-card';
      card.style.animationDelay = i * 25 + 'ms';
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
      dt.textContent = '· ' + new Date(r.date).toLocaleDateString(LOCALE, { month: 'short', year: 'numeric' });
      who.append(av, nm, dt);
      card.append(p, who);
      // Réponse de l'équipe : sous l'avis, avec le logo Grwoth
      if (r.reply && r.reply.text) {
        const rp = document.createElement('div');
        rp.className = 'rev-reply';
        const head = document.createElement('div');
        head.className = 'rev-reply-head';
        const logo = document.createElement('img');
        logo.src = '/g-white.png'; logo.alt = ''; logo.width = 14; logo.height = 14;
        const lg = document.createElement('i');
        lg.append(logo);
        const by = document.createElement('b');
        by.textContent = t('replyBy');
        const when = document.createElement('span');
        when.textContent = '· ' + new Date(r.reply.date).toLocaleDateString(LOCALE, { day: 'numeric', month: 'short' });
        head.append(lg, by, when);
        const rt = document.createElement('p');
        rt.textContent = r.reply.text;
        rp.append(head, rt);
        card.append(rp);
      }
      grid.append(card);
    });
  }
  more.addEventListener('click', () => { const from = shown; shown += 12; addCards(from); });
  fetch(API).then((r) => (r.ok ? r.json() : [])).then((list) => { reviews = Array.isArray(list) ? list : []; window.renderReviews(); }).catch(() => {});

})();
