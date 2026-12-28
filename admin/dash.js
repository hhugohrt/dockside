// Commun aux deux dashboards : connexion (nom + mot de passe, enregistrée), menu, passage d'un dashboard à l'autre.
// Tous les droits sont vérifiés par le serveur (/api/equipe) : rien ici ne protège quoi que ce soit.
const Dash = (() => {
  const API = 'https://grwoth-avis.netlify.app/api', page = document.body.dataset.page;
  const $ = (i) => document.getElementById(i), esc = (s) => String(s ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const get = (k) => { try { return localStorage.getItem(k) || ''; } catch { return ''; } }, set = (k, v) => { try { v ? localStorage.setItem(k, v) : localStorage.removeItem(k); } catch {} };
  const ADMIN = 'grwoth-admin', TEAM = 'grwoth-equipe', WHO = 'grwoth-qui';
  let token = get(ADMIN) || (page === 'equipe' ? get(TEAM) : ''), start = () => {};
  const save = (t) => { token = t; const team = t.startsWith('e.'); set(ADMIN, team ? '' : t); set(TEAM, team ? t : ''); };
  const ICONS = {
    stats: '<path d="M4 20V11M10 20V4M16 20v-6M21 20H3"/>', msgs: '<path d="M4 5h16v11H9l-5 4z"/>', bye: '<path d="M14 4h5v16h-5M10 8l-4 4 4 4M6 12h9"/>', equipe: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c0-3.6 2.9-6 6.5-6s6.5 2.4 6.5 6M16 5a3.3 3.3 0 0 1 0 6.3M18 14.6c2.200.8 3.500 2.700 3.500 5.400"/>',
    annonce: '<path d="M4 10v4h3l8 4V6L7 10zM18.500 9.500a3.500 3.500 0 0 1 0 5"/>', video: '<rect x="3" y="5" width="18" height="14" rx="3"/><path d="M10 9.500v5l4.500-2.500z"/>', ups: '<path d="M12 19V5M6 11l6-6 6 6"/>', bugs: '<path d="M8 9a4 4 0 0 1 8 0v5a4 4 0 0 1-8 0zM8 11H4M20 11h-4M8 15l-3 3M16 15l3 3M9 5.500 7.500 4M15 5.500 16.500 4"/>',
    rep: '<path d="M5 4h14v16H5zM9 9h6M9 13h6"/>', etat: '<path d="M12 4v10M8 10l4 4 4-4M5 19h14"/>', liens: '<path d="M10 14a4 4 0 0 0 5.700 0l3-3a4 4 0 0 0-5.700-5.700l-1 1M14 10a4 4 0 0 0-5.700 0l-3 3a4 4 0 0 0 5.700 5.700l1-1"/>',
    refresh: '<path d="M20 11a8 8 0 1 0-2.300 6.300M20 5v6h-6"/>',
  };
  const svg = (n) => '<svg viewBox="0 0 24 24" aria-hidden="true">' + ICONS[n] + '</svg>';

  async function api(path, opts = {}) {
    const go = () => fetch(API + path, { ...opts, signal: AbortSignal.timeout(40000), headers: { 'Content-Type': 'application/json', ...(token ? { Authorization: 'Bearer ' + token } : {}), ...(opts.headers || {}) } });
    let r = null;
    try { r = await go(); } catch (e) { if (opts.method) throw e; }
    // Lecture ratée (réseau coupé, serveur occupé) : un seul nouvel essai, une seconde plus tard
    if (!opts.method && (!r || r.status >= 500)) { await new Promise((ok) => setTimeout(ok, 1000)); r = await go(); }
    if (r.status === 401) { logout(); throw new Error('auth'); }
    if (r.status >= 500) throw new Error('server');
    const j = await r.json();
    if (path === '/equipe' && j && j.token) save(j.token);
    if (path === '/equipe' && j && j.me) { set(WHO, JSON.stringify({ name: j.me.name, admin: j.me.admin, team: (j.people || []).filter((p) => p.active).map((p) => p.name) })); who(); }
    return j;
  }

  // ---------- Connexion ----------
  const ERR = { password: 'Nom ou mot de passe incorrect.', wait: 'Trop d’essais. Réessaie dans 15 minutes.', short: 'Il faut au moins 8 caractères.', name: 'Ne mets pas ton prénom dans le mot de passe.', expired: 'Ce premier mot de passe a expiré. Demande qu’on le réactive.' };
  const pw = (id, label, auto) => '<label for="' + id + '">' + label + '<span class="pw"><input class="field" type="password" id="' + id + '" autocomplete="' + auto + '" required><button type="button" data-voir="' + id + '">Voir</button></span></label>';
  document.addEventListener('click', (e) => { const b = e.target.closest('[data-voir]'); if (b) { const f = $(b.dataset.voir), v = f.type === 'password'; f.type = v ? 'text' : 'password'; b.textContent = v ? 'Cacher' : 'Voir'; } });
  async function ask(body) {
    try { const r = await fetch(API + '/equipe', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ action: 'login', ...body }), signal: AbortSignal.timeout(30000) }); return await r.json(); } catch { return { error: 'net' }; }
  }
  function enter(j) { save(j.token); if (j.to !== page) location.replace('/' + j.to + '/'); else open(); }
  function form(title, text, fields, button, submit) {
    $('login').innerHTML = '<form><div><img src="/g-white.png" alt=""><h1></h1></div><p></p>' + fields + '<button class="btn primary">' + button + '</button><div class="err" role="alert"></div></form>';
    const f = $('login').firstChild, err = f.querySelector('.err'), b = f.querySelector('.btn.primary');
    f.querySelector('h1').textContent = title; f.querySelector('p').textContent = text;
    f.onsubmit = async (e) => { e.preventDefault(); err.textContent = ''; b.disabled = true; const x = await submit(); if (x) err.textContent = ERR[x] || (x === 'net' || x === 'server' ? 'Connexion impossible. Réessaie.' : x); b.disabled = false; };
    (f.querySelector('input:not([readonly])') || b).focus();
  }
  function login() {
    $('app').hidden = true; $('login').hidden = false;
    form('Connexion', 'Entre ton nom et ton mot de passe.', '<label for="l-name">Nom d’utilisateur<input class="field" id="l-name" name="username" autocomplete="username" autocapitalize="none" spellcheck="false" required></label>' + pw('l-pw', 'Mot de passe', 'current-password'), 'Se connecter', async () => {
      const name = $('l-name').value, password = $('l-pw').value, j = await ask({ name, password });
      if (j.first) return first(j.name, password);
      if (!j.token) return j.error || 'server';
      enter(j);
    });
  }
  // Première connexion : aucun accès avant d'avoir choisi un vrai mot de passe
  function first(name, password) {
    form('Bienvenue ' + name, 'Choisis ton mot de passe à toi : 8 caractères minimum, sans ton prénom.', '<input type="text" name="username" autocomplete="username" readonly hidden value="' + esc(name) + '">' + pw('l-new', 'Nouveau mot de passe', 'new-password') + pw('l-new2', 'Encore une fois', 'new-password'), 'Enregistrer et entrer', async () => {
      if ($('l-new').value !== $('l-new2').value) return 'Les deux mots de passe sont différents.';
      const j = await ask({ name, password, next: $('l-new').value });
      if (!j.token) return j.error || 'server';
      enter(j);
    });
  }
  function logout() { if ($('app').hidden && !token) return; token = ''; for (const k of [ADMIN, TEAM, WHO, TRAD]) set(k, ''); trad = {}; shown.clear(); document.dispatchEvent(new Event('dash-out')); login(); }

  // ---------- Menu, titre et passage d'un dashboard à l'autre ----------
  function who() {
    let w = {}; try { w = JSON.parse(get(WHO)) || {}; } catch {}
    if (!w.name) return;
    const team = w.team || [], label = team.length === 1 ? team[0] : 'Équipe';
    $('switch').hidden = !w.admin;
    $('switch').innerHTML = w.admin ? [['admin', w.name], ['equipe', label]].map(([p, t]) => '<a href="/' + p + '/"' + (p === page ? ' class="on" aria-current="page"' : '') + '>' + esc(t) + '</a>').join('') : '';
    $('me').textContent = w.name[0].toUpperCase();
    $('me-txt').innerHTML = '<b>' + esc(w.name) + '</b>' + (w.admin ? 'Accès à tous les dashboards' : 'Discord et aide');
    $('me-pw').hidden = !!w.admin;
  }
  function tab(name, keep = true) {
    const b = document.querySelector('.tabs button[data-tab="' + name + '"]') || document.querySelector('.tabs button');
    for (const x of document.querySelectorAll('.tabs button')) { const on = x === b; x.classList.toggle('on', on); on ? x.setAttribute('aria-current', 'page') : x.removeAttribute('aria-current'); $('tab-' + x.dataset.tab).hidden = !on; }
    $('title').textContent = b.dataset.title || b.querySelector('span').textContent;
    if (keep) { history.replaceState(null, '', '#' + b.dataset.tab); scrollTo(0, 0); }
    document.dispatchEvent(new CustomEvent('dash-tab', { detail: b.dataset.tab }));
  }
  function open() { $('login').hidden = true; $('login').innerHTML = ''; $('app').hidden = false; who(); start(); tab(location.hash.slice(1), false); }
  function change() {
    const d = document.createElement('dialog');
    d.innerHTML = '<form><h2>Changer mon mot de passe</h2>' + pw('c-old', 'Mot de passe actuel', 'current-password') + pw('c-new', 'Nouveau mot de passe', 'new-password') + '<div class="err" role="alert"></div><div class="line"><button type="button" class="btn" data-x>Annuler</button><button class="btn primary">Enregistrer</button></div></form>';
    document.body.append(d); d.onclose = () => d.remove(); d.querySelector('[data-x]').onclick = () => d.close();
    d.firstChild.onsubmit = async (e) => { e.preventDefault(); const j = await api('/equipe', { method: 'POST', body: JSON.stringify({ action: 'passe', password: $('c-old').value, next: $('c-new').value }) }).catch(() => ({ error: 'net' })); if (j.ok) { save(j.token); d.close(); } else d.querySelector('.err').textContent = j.error === 'password' ? 'Le mot de passe actuel est faux.' : ERR[j.error] || 'Ça n’a pas marché. Réessaie.'; };
    d.showModal();
  }
  // ---------- Traduire en français un texte écrit par quelqu'un (MyMemory, seulement au clic) ----------
  const TRAD = 'grwoth-trad', FR = /^(je|tu|il|elle|on|nous|vous|le|la|les|des|un|une|du|et|est|pas|que|qui|pour|dans|sur|avec|mon|ma|mes|ça|sa|ca|c|j|l|d|qu|n|bonjour|salut|merci|quand|mais|très|plus|sont|ai|a|au|aux|ne|se|ce|cette|faut|jai|cest|bug|trop|bien|ouvre|parfois|vrai|marche|fonctionne|fenêtre|fenêtres|fenetre|barre|écran|ecran|touche|mettre|avoir|fait|faire|peut|peux|peu|être|etre|tout|tous|toujours|sans|chaque|ton|votre|voir|jeux|jeu|jour|serait|aimerais|logiciel|rien|aussi|après|apres|depuis|car|était|j’ai|ordinateur|bureau|taches|tâches|souris|génial|genial|parfait|j’aime|adore|continuez|appli)$/, EN = /^(the|and|is|it|i|to|of|my|you|for|when|with|not|this|that|can|please|have|are|on|in|but|add|would|does|doesn|don|t|hi|hello|your|be|like|app|great|good|love|nice|thank|thanks|very|best|cool)$/;
  const DIA = /[äöüßñ¿¡ąęłńśźżćěščřžůőűăâșțãõ]|[\u0400-\u04ff\u0600-\u06ff\u3040-\u30ff\u4e00-\u9fff\uac00-\ud7af]/i;
  const COMMUN = /^(un|una|il|la|le|l|d|c|n|a|au|se|ne|ma|mes|sa|que|qui|tu|du|on|des|bug|super|sur|plus)$/; // aussi de l'italien, de l'espagnol, de l'allemand, du roumain…
  let trad = {}; try { trad = JSON.parse(get(TRAD)) || {}; } catch {}
  const shown = new Set();
  function foreign(text, lang) { // la langue de l'app ne dit pas toujours celle du texte : on regarde les mots
    const w = String(text).toLowerCase().split(/[^\p{L}]+/u).filter(Boolean), fr = w.filter((x) => FR.test(x)).length, sure = w.filter((x) => FR.test(x) && !COMMUN.test(x)).length, en = w.filter((x) => EN.test(x)).length;
    if (!w.length) return false;
    if (lang === 'fr') return en > fr || (!sure && (DIA.test(text) || w.length > 5));
    return !(sure && fr >= 2 && fr > en && fr / w.length > .2);
  }
  // Un paragraphe, avec son bouton si le texte n'est pas en français
  function text(t, lang) {
    if (!foreign(t, lang)) return '<p>' + esc(t) + '</p>';
    const on = shown.has(t) && trad[t];
    return '<p' + (on ? ' lang="fr"' : '') + '>' + esc(on ? trad[t] : t) + '</p><button type="button" class="tr" data-tr="' + esc(t) + '">' + (on ? 'Voir l’original' : 'Traduire en français') + '</button>';
  }
  const HTML = (s) => { const d = document.createElement('textarea'); d.innerHTML = s; return d.value; };
  const hide = (s) => s.replace(/\S+@\S+/g, '(e-mail)').replace(/\+?\d[\d .()-]{7,}\d/g, '(numéro)');
  const bytes = (s) => new TextEncoder().encode(s).length;
  async function translate(t) {
    if (trad[t]) return trad[t];
    const out = [];
    for (const row of hide(t).split('\n')) {
      const parts = ['']; // moins de 480 octets par envoi, coupé entre deux mots
      for (const w of row.split(/(?<=\s)|(?<=[。！？，])/).flatMap((x) => bytes(x) > 440 ? x.match(/.{1,100}/gsu) : [x])) bytes(parts[parts.length - 1] + w) > 480 ? parts.push(w) : parts[parts.length - 1] += w;
      const done = [];
      for (const p of parts) {
        if (!p.trim()) continue;
        const j = await (await fetch('https://api.mymemory.translated.net/get?q=' + encodeURIComponent(p.trim()) + '&langpair=autodetect%7Cfr', { signal: AbortSignal.timeout(20000), referrerPolicy: 'no-referrer' })).json();
        const x = j.responseData && j.responseData.translatedText;
        if (j.quotaFinished || String(j.responseStatus) === '429') throw new Error('quota');
        // « mêmes langues » : ce morceau est déjà en français
        if (String(j.responseStatus) !== '200') { if (/DISTINCT LANGUAGES/i.test(x + j.responseDetails)) { done.push(p.trim()); continue; } throw new Error('service'); }
        done.push(HTML(x).trim());
      }
      out.push(done.join(' '));
    }
    trad[t] = out.join('\n').trim();
    if (/grwoth/i.test(t)) trad[t] = trad[t].replace(/\b(growth|croissance)\b/gi, 'Grwoth'); // le nom de l'app n'est pas un mot à traduire
    const keys = Object.keys(trad); for (const k of keys.slice(0, Math.max(0, keys.length - 200))) delete trad[k];
    set(TRAD, JSON.stringify(trad));
    return trad[t];
  }
  document.addEventListener('click', async (e) => {
    const b = e.target.closest('[data-tr]'); if (!b) return;
    const t = b.dataset.tr, p = b.previousElementSibling;
    if (shown.has(t)) { shown.delete(t); p.textContent = t; p.removeAttribute('lang'); b.textContent = 'Traduire en français'; return; }
    b.disabled = true; b.textContent = 'Traduction…';
    try { const x = await translate(t); shown.add(t); p.textContent = x; p.lang = 'fr'; b.textContent = 'Voir l’original'; }
    catch (x) { b.textContent = x.message === 'quota' ? 'Limite du jour atteinte, réessaie demain' : 'Ça n’a pas marché, réessayer'; }
    b.disabled = false;
  });

  // ---------- Graphique en barres (une série, survol avec infobulle, tableau de données) ----------
  const fmt = (n) => Number(n || 0).toLocaleString('fr-FR');
  function bars(el, rows, color, label) {
    el._bars = [rows, color, label];
    const W = Math.max(240, el.clientWidth || 560), H = 190, L = 34, B = 22, T = 8;
    const max = Math.max(1, ...rows.map((r) => r.v));
    const tick = (() => { const raw = Math.max(1, max / 4), p = Math.pow(10, Math.floor(Math.log10(raw))); for (const m of [1, 2, 5, 10]) if (m * p >= raw) return m * p; })();
    const nice = tick * 4;
    const step = (W - L) / rows.length, bw = Math.max(2, step - 2);
    const y = (v) => H - B - (v / nice) * (H - B - T);
    let g = '';
    for (let i = 0; i <= 4; i++) {
      const v = (nice / 4) * i, yy = y(v);
      g += `<line x1="${L}" x2="${W}" y1="${yy}" y2="${yy}" stroke="${i ? 'var(--grid)' : 'var(--axis)'}" stroke-width="1"/>`;
      g += `<text x="${L - 6}" y="${yy + 4}" text-anchor="end" font-size="11" fill="var(--mute)">${fmt(v % 1 ? v.toFixed(1) : v)}</text>`;
    }
    rows.forEach((r, i) => {
      const x = L + i * step + 1, top = y(r.v), h = H - B - top;
      if (h > 0) {
        const rr = Math.min(4, bw / 2, h);
        g += `<path d="M${x},${H - B} V${top + rr} Q${x},${top} ${x + rr},${top} H${x + bw - rr} Q${x + bw},${top} ${x + bw},${top + rr} V${H - B} Z" fill="${color}"/>`;
      }
      if ((i % 5 === 0 && (W > 420 || rows.length - i > 5)) || i === rows.length - 1) g += `<text x="${x + bw / 2}" y="${H - 6}" text-anchor="middle" font-size="11" fill="var(--mute)">${r.short}</text>`;
      g += `<rect class="hit" data-i="${i}" x="${L + i * step}" y="${T}" width="${step}" height="${H - B - T}" fill="transparent"/>`;
    });
    el.innerHTML = `<svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="none" role="img" aria-label="${esc(label)}">${g}</svg><div class="tip" hidden></div>
      <details class="data"><summary>Voir les données</summary><table><tr><th>Jour</th><th class="n">${esc(label)}</th></tr>${rows.map((r) => `<tr><td>${r.long}</td><td class="n">${fmt(r.v)}</td></tr>`).join('')}</table></details>`;
    const tip = el.querySelector('.tip'), svg = el.querySelector('svg');
    svg.addEventListener('mousemove', (e) => {
      const t = e.target.closest('.hit');
      if (!t) { tip.hidden = true; return; }
      const r = rows[+t.dataset.i], box = svg.getBoundingClientRect(), k = box.width / W;
      tip.innerHTML = `${r.long}<br><b>${fmt(r.v)}</b> ${esc(label.toLowerCase())}`;
      tip.style.left = (L + (+t.dataset.i + 0.5) * step) * k + 'px';
      tip.style.top = (y(r.v) * (box.height / H) - 6) + 'px';
      tip.hidden = false;
    });
    svg.addEventListener('mouseleave', () => { tip.hidden = true; });
  }
  const dayLabels = (day) => { const d = new Date(day + 'T12:00:00'); return { short: d.toLocaleDateString('fr-FR', { day: 'numeric', month: 'short' }), long: d.toLocaleDateString('fr-FR', { weekday: 'short', day: 'numeric', month: 'long' }) }; };
  let lastW = innerWidth;
  const redraw = () => { for (const el of document.querySelectorAll('.chart')) if (el._bars && el.clientWidth) bars(el, ...el._bars); };
  addEventListener('resize', () => { if (innerWidth !== lastW) { lastW = innerWidth; redraw(); } });
  document.addEventListener('dash-tab', redraw);

  // ---------- Onglet « Liens » : grwoth.io/nom (le même dans les deux dashboards) ----------
  const nb = (x) => Number(x || 0).toLocaleString('fr-FR'), s = (n) => (n > 1 ? 's' : '');
  function liens() {
    const el = $('tab-liens'); let list = null;
    el.innerHTML = '<p class="note">Crée un lien pour quelqu’un, par exemple grwoth.io/tom. Il le met dans sa bio, et tu vois combien de gens ont installé Grwoth grâce à lui.</p><form class="card new-link"><label for="li-name">Nom du lien</label><div><span class="pre"><i>grwoth.io/</i><input class="field" id="li-name" maxlength="30" placeholder="tom" autocapitalize="none" autocomplete="off" spellcheck="false" required></span><button class="btn primary">Créer le lien</button></div><div class="err" role="alert"></div></form><div id="li-list"><div class="empty">Chargement…</div></div><p class="note"><b>Les installations sont une estimation.</b> On compte un nouveau PC quand il installe Grwoth dans les 3 jours, avec la même connexion internet que la visite. Quelqu’un qui ouvre le lien en 4G puis installe chez lui n’est pas compté.</p>';
    const err = el.querySelector('.err'), send = async (b) => { const j = await api('/equipe', { method: 'POST', body: JSON.stringify(b) }); if (j.error) throw new Error(j.error); return j; };
    const card = (l) => '<article class="card link' + (l.off ? ' off' : '') + '"><div class="lh"><div><b>grwoth.io/' + esc(l.slug) + '</b><span>' + (l.off ? 'Désactivé · ' : '') + 'créé par ' + esc(l.by) + ' le ' + new Date(l.date).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long' }) + '</span></div>' + (l.off ? '' : '<button class="btn" data-copie="' + esc(l.slug) + '">Copier le lien</button>') + '</div><dl><div class="main"><dt>Installations</dt><dd>' + nb(l.installs) + '</dd><small>' + (l.installs ? nb(l.kept) + (l.kept > 1 ? ' l’ont encore' : ' l’a encore') : 'pas encore') + '</small></div><div><dt>Visites</dt><dd>' + nb(l.visits) + '</dd><small>' + nb(l.visits7) + ' sur 7 jours</small></div><div><dt>Clics « Télécharger »</dt><dd>' + nb(l.clicks) + '</dd><small>sur ordinateur</small></div></dl><button class="tr" data-off="' + esc(l.slug) + '">' + (l.off ? 'Réactiver' : 'Désactiver') + '</button><button class="tr del" data-suppr="' + esc(l.slug) + '">Supprimer</button></article>';
    async function load() {
      try { list = (await api('/equipe?liens=1')).liens; if (!list) throw 0; } catch { if (!list && token) $('li-list').innerHTML = '<div class="empty">Ça n’a pas chargé. Appuie sur le bouton d’actualisation, en haut.</div>'; return; }
      const t = list.reduce((n, l) => n + l.installs, 0);
      $('li-list').innerHTML = list.length ? '<h2>' + nb(t) + ' installation' + s(t) + ' avec ' + nb(list.length) + ' lien' + s(list.length) + '</h2><div class="links-grid">' + list.map(card).join('') + '</div>' : '<div class="empty">Aucun lien pour l’instant.</div>';
    }
    el.querySelector('form').onsubmit = async (e) => {
      e.preventDefault(); const b = el.querySelector('.new-link .btn'), i = $('li-name'); err.textContent = ''; b.disabled = true;
      try { await send({ action: 'lien', name: i.value }); i.value = ''; await load(); } catch (x) { err.textContent = { name: 'Écris un nom de 2 à 24 lettres ou chiffres.', reserved: 'Ce nom est déjà utilisé par le site. Choisis-en un autre.', exists: 'Ce lien existe déjà.' }[x.message] || 'Ça n’a pas marché. Réessaie.'; }
      b.disabled = false;
    };
    el.addEventListener('click', async (e) => {
      const b = e.target.closest('[data-copie], [data-off], [data-suppr]'); if (!b) return;
      if (b.dataset.copie) { try { await navigator.clipboard.writeText('https://grwoth.io/' + b.dataset.copie); b.textContent = 'Copié'; } catch { b.textContent = 'grwoth.io/' + b.dataset.copie; } setTimeout(() => { b.textContent = 'Copier le lien'; }, 2200); return; }
      if (b.dataset.suppr) {
        if (!confirm('Supprimer grwoth.io/' + b.dataset.suppr + ' et tous ses chiffres ? On ne peut pas revenir en arrière.')) return;
        b.disabled = true; try { await send({ action: 'lien-suppr', slug: b.dataset.suppr }); await load(); } catch { b.disabled = false; b.textContent = 'Réessayer'; }
        return;
      }
      const l = list.find((x) => x.slug === b.dataset.off); if (!l.off && !confirm('Désactiver grwoth.io/' + l.slug + ' ? Le lien ne marchera plus, mais ses chiffres restent.')) return;
      b.disabled = true; try { await send({ action: 'lien-off', slug: l.slug, off: !l.off }); await load(); } catch { b.disabled = false; b.textContent = 'Réessayer'; }
    });
    document.addEventListener('dash-tab', ({ detail: t }) => { if (t === 'liens') load(); });
    document.addEventListener('dash-out', () => { list = null; $('li-list').innerHTML = ''; });
    $('refresh').addEventListener('click', () => { if (!el.hidden) load(); });
  }

  function init(fn) {
    liens();
    start = fn;
    for (const b of document.querySelectorAll('.tabs button')) { b.insertAdjacentHTML('afterbegin', svg(b.dataset.tab)); b.onclick = () => tab(b.dataset.tab); }
    $('refresh').innerHTML = svg('refresh');
    $('logout').onclick = logout; $('me-pw').onclick = () => { $('menu').open = false; change(); };
    document.addEventListener('click', (e) => { if (!e.target.closest('#menu')) $('menu').open = false; });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') $('menu').open = false; });
    if (token) open(); else if (page === 'admin' && get(TEAM)) location.replace('/equipe/'); else login();
  }
  return { bars, dayLabels, api, init, logout, tab, text, foreign, esc, get, set, token: () => token, API };
})();
