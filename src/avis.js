// Page des avis, une par langue : textes et contenu (mise en page dans style.css, « Page des avis » ; vie dans /avis.js)
const T = {
  en: { slug: 'reviews/', title: 'Grwoth Interface reviews – what Windows users say', desc: 'Real reviews from people who use Grwoth Interface on Windows 10 and 11, left from the app, one per PC.', h1: 'What people<br><em>really think.</em>', lead: 'Reviews left from the app by people who use it, one per PC.', all: 'All reviews', replied: 'With a reply from Grwoth', more: 'Show more', none: 'No reviews here yet.', of: 'out of 5', give: 'Tell us <em>yours.</em>', how: 'In Grwoth, open <b>Settings › Leave a review</b>. It takes 30 seconds, no account needed.', count: ['review', 'reviews'], stars: 'Show only {n}-star reviews', og: 'What people really think of Grwoth' },
  fr: { slug: 'fr/avis/', title: "Avis sur Grwoth Interface : ce qu'en pensent les utilisateurs", desc: "Les vrais avis de ceux qui utilisent Grwoth Interface sur Windows 10 et 11, laissés depuis l'app, un seul par PC.", h1: "Ce qu'ils en<br><em>pensent vraiment.</em>", lead: "Des avis laissés depuis l'app par ceux qui l'utilisent, un seul par PC.", all: 'Tous les avis', replied: 'Avec une réponse de Grwoth', more: 'Voir plus', none: "Pas encore d'avis ici.", of: 'sur 5', give: 'Et toi, <em>ton avis ?</em>', how: "Dans Grwoth, ouvre <b>Réglages › Laisser un avis</b>. Ça prend 30 secondes, sans compte.", count: ['avis', 'avis'], stars: 'Voir seulement les avis {n} étoiles', og: "Ce qu'ils pensent vraiment de Grwoth" },
  es: { slug: 'es/resenas/', title: 'Reseñas de Grwoth Interface: qué opinan los usuarios', desc: 'Reseñas reales de quienes usan Grwoth Interface en Windows 10 y 11, escritas desde la app, una por PC.', h1: 'Lo que opinan<br><em>de verdad.</em>', lead: 'Reseñas escritas desde la app por quienes la usan, una por PC.', all: 'Todas las reseñas', replied: 'Con respuesta de Grwoth', more: 'Ver más', none: 'Aún no hay reseñas aquí.', of: 'de 5', give: '¿Y tú, <em>qué opinas?</em>', how: 'En Grwoth, abre <b>Ajustes › Dejar una reseña</b>. Son 30 segundos, sin cuenta.', count: ['reseña', 'reseñas'], stars: 'Ver solo las reseñas de {n} estrellas', og: 'Lo que opinan de verdad de Grwoth' },
  it: { slug: 'it/recensioni/', title: 'Recensioni di Grwoth Interface: cosa ne pensa chi la usa', desc: "Recensioni vere di chi usa Grwoth Interface su Windows 10 e 11, scritte dall'app, una per PC.", h1: 'Cosa ne pensano<br><em>davvero.</em>', lead: "Recensioni scritte dall'app da chi la usa, una per PC.", all: 'Tutte le recensioni', replied: 'Con risposta di Grwoth', more: 'Mostra altre', none: 'Ancora nessuna recensione qui.', of: 'su 5', give: 'E tu, <em>cosa ne pensi?</em>', how: 'In Grwoth, apri <b>Impostazioni › Lascia una recensione</b>. Bastano 30 secondi, senza account.', count: ['recensione', 'recensioni'], stars: 'Mostra solo le recensioni da {n} stelle', og: 'Cosa pensano davvero di Grwoth' },
  de: { slug: 'de/bewertungen/', title: 'Bewertungen zu Grwoth Interface: das sagen die Nutzer', desc: 'Echte Bewertungen von Menschen, die Grwoth Interface unter Windows 10 und 11 nutzen, aus der App abgegeben, eine pro PC.', h1: 'Was andere<br><em>wirklich denken.</em>', lead: 'Bewertungen aus der App, von Menschen, die sie nutzen, eine pro PC.', all: 'Alle Bewertungen', replied: 'Mit Antwort von Grwoth', more: 'Mehr anzeigen', none: 'Hier gibt es noch keine Bewertungen.', of: 'von 5', give: 'Und was <em>meinst du?</em>', how: 'Öffne in Grwoth <b>Einstellungen › Bewertung abgeben</b>. Dauert 30 Sekunden, ohne Konto.', count: ['Bewertung', 'Bewertungen'], stars: 'Nur Bewertungen mit {n} Sternen zeigen', og: 'Was andere wirklich über Grwoth denken' },
  zh: { slug: 'zh/reviews/', title: 'Grwoth Interface 用户评价', desc: '来自 Windows 10 和 11 用户的真实评价，均在应用内提交，每台电脑限一条。', h1: '大家的<br><em>真实看法。</em>', lead: '均由实际用户在应用内提交，每台电脑限一条。', all: '全部评价', replied: '有 Grwoth 回复', more: '显示更多', none: '这里还没有评价。', of: '满分 5 分', give: '你觉得<em>怎么样？</em>', how: '在 Grwoth 中打开<b>设置 › 留下评价</b>，只需 30 秒，无需账号。', count: ['条评价', '条评价'], stars: '只看 {n} 星评价', og: '大家对 Grwoth 的真实看法' },
  ru: {"slug":"ru/otzyvy/","title":"Отзывы о Grwoth Interface – что говорят пользователи Windows","desc":"Настоящие отзывы людей, которые используют Grwoth Interface на Windows 10 и 11. Оставлены из приложения, по одному с каждого ПК.","h1":"Что люди<br><em>думают на самом деле.</em>","lead":"Отзывы оставлены из приложения теми, кто им пользуется, по одному с каждого ПК.","all":"Все отзывы","replied":"С ответом от Grwoth","more":"Показать ещё","none":"Здесь пока нет отзывов.","of":"из 5","give":"Расскажи <em>и ты.</em>","how":"В Grwoth открой <b>Настройки › Оставить отзыв</b>. Это займёт 30 секунд, аккаунт не нужен.","count":["отзыв","отзыва","отзывов"],"stars":"Показать только отзывы на {n} из 5","og":"Что люди на самом деле думают о Grwoth"},
  pl: {"slug":"pl/opinie/","title":"Opinie o Grwoth Interface – co mówią użytkownicy Windows","desc":"Prawdziwe opinie osób, które używają Grwoth Interface na Windows 10 i 11, wystawione z aplikacji, jedna na komputer.","h1":"Co ludzie<br><em>naprawdę myślą.</em>","lead":"Opinie wystawione z aplikacji przez osoby, które jej używają, jedna na komputer.","all":"Wszystkie opinie","replied":"Z odpowiedzią Grwoth","more":"Pokaż więcej","none":"Nie ma tu jeszcze opinii.","of":"na 5","give":"Podziel się <em>swoją.</em>","how":"W Grwoth otwórz <b>Ustawienia › Zostaw opinię</b>. Zajmie to 30 sekund, bez konta.","count":["opinia","opinie","opinii"],"stars":"Pokaż tylko opinie z oceną {n}","og":"Co ludzie naprawdę myślą o Grwoth"},
  tr: {"slug":"tr/yorumlar/","title":"Grwoth Interface yorumları – Windows kullanıcıları ne diyor","desc":"Grwoth Interface’i Windows 10 ve 11’de kullananların gerçek yorumları. Uygulamadan, bilgisayar başına bir tane bırakıldı.","h1":"İnsanlar<br><em>gerçekte ne düşünüyor.</em>","lead":"Uygulamayı kullananların uygulamadan bıraktığı yorumlar, bilgisayar başına bir tane.","all":"Tüm yorumlar","replied":"Grwoth yanıtlı","more":"Daha fazla göster","none":"Burada henüz yorum yok.","of":"5 üzerinden","give":"Seninkini <em>de yaz.</em>","how":"Grwoth’ta <b>Ayarlar › Yorum bırak</b> bölümünü aç. 30 saniye sürer, hesap gerekmez.","count":["yorum","yorum"],"stars":"Yalnızca {n} yıldızlı yorumları göster","og":"İnsanlar Grwoth hakkında gerçekte ne düşünüyor"},
};
// Russe et polonais : trois formes (1, 2 à 4, 5 et plus)
const plural = (a, n, l) => a[a.length > 2 ? { one: 0, few: 1 }[new Intl.PluralRules(l).select(n)] ?? 2 : n > 1 ? 1 : 0];
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
const COMMA = { fr: 1, es: 1, it: 1, de: 1, ru: 1, pl: 1, tr: 1 };
const LOCALE = { en: 'en-US', fr: 'fr-FR', es: 'es-ES', it: 'it-IT', de: 'de-DE', zh: 'zh-CN', ru: 'ru-RU', pl: 'pl-PL', tr: 'tr-TR' };
const stars = (n) => `<span class="stars" role="img" aria-label="${n}/5">${'★'.repeat(n)}<span class="off">${'★'.repeat(5 - n)}</span></span>`;
const card = (r, l) => `<article class="rev-card">${stars(r.rating)}<p>${esc(r.text)}</p><div class="rev-who"><i>${esc(([...(r.name || '?')][0] || '?').toUpperCase())}</i><b>${esc(r.name)}</b><span>· ${new Date(r.date).toLocaleDateString(LOCALE[l], { month: 'short', year: 'numeric' })}</span></div></article>`;

// Contenu de <main> ; les premiers avis sont déjà dans la page (Google, aperçus), /avis.js met la liste à jour
function main(l, reviews, { store, home }) {
  const t = T[l];
  const n = reviews.length;
  const avg = n ? (reviews.reduce((a, r) => a + r.rating, 0) / n).toFixed(1) : '–';
  const by = (k) => reviews.filter((r) => r.rating === k).length;
  const words = { more: t.more, none: t.none, count: t.count };
  return `<main id="top" class="avis" data-words="${esc(JSON.stringify(words))}">
  <section class="avis-top">
    <h1>${t.h1}</h1>
    <p class="lead">${t.lead}</p>
    <div class="avis-score">
      <div class="avis-note"><b id="av-avg">${COMMA[l] ? avg.replace('.', ',') : avg}</b><div>${stars(Math.round(Number(avg)) || 0)}<span><span id="av-count">${n}</span> <span id="av-word">${plural(t.count, n, l)}</span> · ${t.of}</span></div></div>
      <div class="avis-bars">
${[5, 4, 3, 2, 1].map((k) => `        <button type="button" data-star="${k}" aria-pressed="false" aria-label="${esc(t.stars.replace('{n}', k))}"><span>${k} ★</span><i><u style="width:${n ? (by(k) / n * 100).toFixed(1) : 0}%"></u></i><em>${by(k)}</em></button>`).join('\n')}
      </div>
    </div>
  </section>
  <section class="avis-list">
    <div class="avis-filters" role="group">
      <button type="button" data-f="all" aria-pressed="true">${t.all}</button>
      <button type="button" data-f="reply" aria-pressed="false">${t.replied}</button>
    </div>
    <div class="avis-cols" id="av-cols" aria-live="polite"><div class="avis-static">${reviews.slice(0, 12).map((r) => card(r, l)).join('')}</div></div>
    <button type="button" class="avis-more" id="av-more" hidden>${t.more}</button>
  </section>
  <section class="avis-give">
    <h2>${t.give}</h2>
    <p>${t.how}</p>
    ${store}
    <a class="back" href="${home}">Grwoth Interface</a>
  </section>
</main>`;
}
module.exports = { T, main };
