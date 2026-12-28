// Page des avis : liste à jour, filtres par note, suite au clic
(() => {
  const root = document.querySelector('.avis');
  const W = JSON.parse(root.dataset.words);
  const L = (document.documentElement.lang || 'en').slice(0, 2);
  const LOC = { en: 'en-US', fr: 'fr-FR', es: 'es-ES', it: 'it-IT', de: 'de-DE', zh: 'zh-CN', ru: 'ru-RU', pl: 'pl-PL', tr: 'tr-TR' }[L] || 'en-US';
  const BY = { en: 'Reply from Grwoth', fr: 'Réponse de Grwoth', es: 'Respuesta de Grwoth', it: 'Risposta di Grwoth', de: 'Antwort von Grwoth', zh: 'Grwoth 回复', ru: 'Ответ от Grwoth', pl: 'Odpowiedź Grwoth', tr: 'Grwoth’un yanıtı' }[L];
  const cols = document.getElementById('av-cols'), more = document.getElementById('av-more');
  const el = (tag, cls, txt) => { const e = document.createElement(tag); if (cls) e.className = cls; if (txt != null) e.textContent = txt; return e; };
  let all = [], star = 0, reply = false, shown = 24, n = 0;

  function stars(k) {
    const s = el('span', 'stars', '★'.repeat(k));
    s.setAttribute('role', 'img'); s.setAttribute('aria-label', k + '/5');
    s.append(el('span', 'off', '★'.repeat(5 - k)));
    return s;
  }
  function card(r) {
    const c = el('article', 'rev-card'), who = el('div', 'rev-who');
    who.append(el('i', '', ([...(r.name || '?')][0] || '?').toUpperCase()), el('b', '', r.name), el('span', '', '· ' + new Date(r.date).toLocaleDateString(LOC, { month: 'short', year: 'numeric' })));
    c.append(stars(r.rating), el('p', '', r.text), who);
    if (r.reply && r.reply.text) {
      const box = el('div', 'rev-reply'), head = el('div', 'rev-reply-head'), i = el('i'), img = el('img');
      img.src = '/g-white.png'; img.alt = ''; i.append(img);
      head.append(i, el('b', '', BY)); box.append(head, el('p', '', r.reply.text)); c.append(box);
    }
    return c;
  }
  const list = () => all.filter((r) => (!star || r.rating === star) && (!reply || (r.reply && r.reply.text)));
  const wanted = () => Math.max(1, Math.min(3, Math.floor((cols.clientWidth + 18) / 318)));
  // Chaque avis va dans la colonne la plus courte : pas de trous entre un avis court et un long
  function draw(from) {
    const l = list();
    if (!from) {
      n = wanted();
      cols.replaceChildren(...Array.from({ length: n }, () => el('div', 'avis-col')));
      if (!l.length) cols.replaceChildren(el('p', 'avis-none', W.none));
    }
    if (l.length) {
      l.slice(from, shown).forEach((r, i) => {
        const c = card(r);
        c.style.animationDelay = Math.min(i, 12) * 25 + 'ms';
        [...cols.children].reduce((a, b) => (b.offsetHeight < a.offsetHeight ? b : a)).append(c);
      });
    }
    more.hidden = l.length <= shown;
  }
  const bars = document.querySelectorAll('[data-star]'), tabs = document.querySelectorAll('[data-f]');
  function pick() {
    for (const b of bars) b.setAttribute('aria-pressed', String(Number(b.dataset.star) === star));
    for (const b of tabs) b.setAttribute('aria-pressed', String(b.dataset.f === 'reply' ? reply : !reply && !star));
    shown = 24;
    draw(0);
  }
  for (const b of bars) b.addEventListener('click', () => { const k = Number(b.dataset.star); star = star === k ? 0 : k; pick(); });
  for (const b of tabs) b.addEventListener('click', () => { if (b.dataset.f === 'all') { star = 0; reply = false; } else reply = !reply; pick(); });
  more.addEventListener('click', () => { const f = shown; shown += 24; draw(f); });
  let wait;
  addEventListener('resize', () => { clearTimeout(wait); wait = setTimeout(() => { if (all.length && wanted() !== n) draw(0); }, 150); });

  fetch('https://grwoth-avis.netlify.app/api/reviews').then((r) => (r.ok ? r.json() : [])).then((d) => {
    all = (Array.isArray(d) ? d : []).filter((r) => r && r.rating >= 1 && r.rating <= 5);
    if (!all.length) return;
    const avg = (all.reduce((a, r) => a + r.rating, 0) / all.length).toFixed(1);
    document.getElementById('av-avg').textContent = ['fr', 'es', 'it', 'de', 'ru', 'pl', 'tr'].includes(L) ? avg.replace('.', ',') : avg;
    document.getElementById('av-count').textContent = all.length;
    document.getElementById('av-word').textContent = W.count[W.count.length > 2 ? { one: 0, few: 1 }[new Intl.PluralRules(L).select(all.length)] ?? 2 : all.length > 1 ? 1 : 0];
    for (const b of bars) {
      const k = all.filter((r) => r.rating === Number(b.dataset.star)).length;
      b.querySelector('u').style.width = (k / all.length * 100).toFixed(1) + '%';
      b.querySelector('em').textContent = k;
    }
    all = all.filter((r) => r.text);
    draw(0);
  }).catch(() => {});
})();
