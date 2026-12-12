// Petit outil : trouver / remplacer le contenu des éléments marqués data-i18n="clé"
function eachKey(html, attr, cb) {
  const re = new RegExp(`<([a-zA-Z0-9]+)([^>]*?)\\s${attr}="([^"]+)"([^>]*)>`, 'g');
  let out = '', last = 0, m;
  while ((m = re.exec(html))) {
    const tag = m[1], key = m[3];
    const start = m.index + m[0].length;
    // fin de l'élément, en tenant compte des balises identiques imbriquées
    let depth = 1, i = start;
    const open = new RegExp(`<${tag}[\\s>]`, 'g'), close = new RegExp(`</${tag}>`, 'g');
    while (depth > 0) {
      open.lastIndex = i; close.lastIndex = i;
      const o = open.exec(html), c = close.exec(html);
      if (!c) throw new Error('balise non fermée ' + key);
      if (o && o.index < c.index) { depth++; i = o.index + 1; } else { depth--; i = c.index + (depth ? 1 : 0); }
    }
    const end = i;
    const inner = html.slice(start, end);
    const rep = cb(key, inner);
    out += html.slice(last, start) + (rep == null ? inner : rep);
    last = end;
    re.lastIndex = end;
  }
  return out + html.slice(last);
}
function eachPh(html, cb) {
  return html.replace(/data-i18n-ph="([^"]+)" placeholder="([^"]*)"/g, (all, k, v) => {
    const r = cb(k, v);
    return `data-i18n-ph="${k}" placeholder="${r == null ? v : r.replace(/"/g, '&quot;')}"`;
  });
}
module.exports = { eachKey, eachPh };
