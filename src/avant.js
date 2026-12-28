// « Le même PC, en mieux » : le même bureau et la même photo, avant et après Grwoth, avec une barre à glisser.
// Images : avant/<avant|apres>-<langue>[-tel].webp, faites avec la fenêtre d'essai du site (outil : voir la mémoire du projet).
const T = {
  fr: ['Avant', 'Après', 'Comparer le bureau avant et après Grwoth', 'Bureau Windows normal', 'Le même bureau avec Grwoth Interface'],
  en: ['Before', 'After', 'Compare the desktop before and after Grwoth', 'Standard Windows desktop', 'The same desktop with Grwoth Interface'],
  es: ['Antes', 'Después', 'Comparar el escritorio antes y después de Grwoth', 'Escritorio de Windows normal', 'El mismo escritorio con Grwoth Interface'],
  it: ['Prima', 'Dopo', 'Confronta il desktop prima e dopo Grwoth', 'Desktop Windows normale', 'Lo stesso desktop con Grwoth Interface'],
  de: ['Vorher', 'Nachher', 'Desktop vor und nach Grwoth vergleichen', 'Normaler Windows-Desktop', 'Derselbe Desktop mit Grwoth Interface'],
  zh: ['之前', '之后', '对比使用 Grwoth 前后的桌面', '普通 Windows 桌面', '使用 Grwoth Interface 的同一桌面'],
  ru: ["До","После","Сравнить рабочий стол до и после Grwoth","Обычный рабочий стол Windows","Тот же рабочий стол с Grwoth Interface"],
  pl: ["Przed","Po","Porównaj pulpit przed i po Grwoth","Zwykły pulpit Windows","Ten sam pulpit z Grwoth Interface"],
  tr: ["Önce","Sonra","Grwoth öncesi ve sonrası masaüstünü karşılaştır","Normal Windows masaüstü","Grwoth Interface ile aynı masaüstü"],
};
exports.html = (l) => {
  const t = T[l];
  const pic = (k, alt) => `<picture class="ba-${k}"><source media="(max-width: 700px)" srcset="/avant/${k}-${l}-tel.webp" width="960" height="1000"><img src="/avant/${k}-${l}.webp" width="1920" height="1080" alt="${alt}" loading="lazy" decoding="async" draggable="false"></picture>`;
  return `<div class="ba" id="ba">${pic('avant', t[3])}${pic('apres', t[4])}<span class="ba-tag l">${t[0]}</span><span class="ba-tag r">${t[1]}</span><i class="ba-bar"><b><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6l-6 6 6 6M15 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg></b></i><input type="range" min="0" max="100" step="0.1" value="50" aria-label="${t[2]}"></div>`;
};
