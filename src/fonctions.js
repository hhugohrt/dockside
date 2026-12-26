// « Trois choses, bien faites » : trois petites scènes de l'app en mouvement, sur les deux vraies photos du site.
// Mêmes pièces et mêmes mesures que la fenêtre d'essai (essai.js) ; mouvements : main.js « Fonctions en images ».
const { parts } = require('./essai');
const CUR = '<svg viewBox="0 0 24 24"><path d="M5 3l14.2 11.2-6.3.7 3.6 6.8-2.9 1.5-3.6-6.9L5 20.6z" fill="#fff" stroke="#111" stroke-width="1.3" stroke-linejoin="round"/></svg>';
const scene = (k, l, bg, pos, inner, attrs = '') => `<div class="gvis es gv-${k}" id="gv-${k}" data-i="c" data-t="0" data-playing aria-hidden="true" inert${attrs}><div class="es-in"><img class="es-wall" src="${bg}" style="object-position:${pos}" width="1280" height="720" alt="" loading="lazy" decoding="async" draggable="false">${inner}</div></div>`;
exports.dock = (l) => {
  const p = parts(l), a = (id, n, on) => `<div class="es-app${on ? ' on' : ''}" data-n="${n}">${p.img(id, 46)}<u></u></div>`;
  return scene('dock', l, '/envoi/mer.webp', '30% 50%', `<div class="es-dock"><i class="es-plate"></i>${a('start', p.x.start)}<i class="es-sep"></i>${a('chrome', 'Google Chrome', 1)}${a('discord', 'Discord', 1)}${a('spotify', 'Spotify', 1)}${a('whatsapp', 'WhatsApp')}<i class="es-sep"></i>${a('trash', p.x.trash)}<span class="es-tip"></span></div><div class="gv-cur">${CUR}</div>`);
};
exports.widgets = (l) => {
  const p = parts(l);
  return scene('widgets', l, '/essai/rouge.webp', '60% 50%', `${p.meteo(58, 53)}<i class="gv-g"></i><i class="gv-g b"></i><div class="gv-drag">${p.cal(238, 53)}<div class="gv-cur">${CUR}</div></div>`);
};
exports.ile = (l) => scene('ile', l, '/envoi/mer.webp', '70% 50%', parts(l).ile(''));
