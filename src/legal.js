// Confidentialité, conditions, licences : français et anglais seulement (les autres langues pointent vers l'anglais).
// Chaque phrase est vérifiée dans le code (app : feedback.rs, translate.rs… ; serveur : grwoth-avis/netlify). À relire si
// l'app contacte un nouveau service. Ne jamais écrire « on ne collecte rien ».
const LANGS = ['en', 'fr'];
const MAIL = '<a href="mailto:hello@grwoth.io">hello@grwoth.io</a>';
const ul = (a) => `<ul>${a.map((x) => `<li>${x}</li>`).join('')}</ul>`;
const LIBS = [
  ['Inter', 'SIL Open Font License 1.1', 'https://github.com/rsms/inter'],
  ['windows-rs', 'MIT / Apache-2.0', 'https://github.com/microsoft/windows-rs'],
  ['webview2-com', 'MIT', 'https://github.com/wravery/webview2-rs'],
  ['ed25519-dalek, curve25519-dalek', 'BSD-3-Clause', 'https://github.com/dalek-cryptography/curve25519-dalek'],
  ['subtle', 'BSD-3-Clause', 'https://github.com/dalek-cryptography/subtle'],
  ['sha2, digest, block-buffer, crypto-common, cpufeatures', 'MIT / Apache-2.0', 'https://github.com/RustCrypto'],
  ['generic-array', 'MIT', 'https://github.com/fizyk20/generic-array'],
  ['typenum', 'MIT / Apache-2.0', 'https://github.com/paholg/typenum'],
  ['serde_json, serde, itoa', 'MIT / Apache-2.0', 'https://github.com/serde-rs/json'],
  ['zmij', 'MIT', 'https://crates.io/crates/zmij'],
  ['memchr', 'Unlicense / MIT', 'https://github.com/BurntSushi/memchr'],
  ['qrcode', 'MIT / Apache-2.0', 'https://github.com/kennytm/qrcode-rust'],
  ['cfg-if', 'MIT / Apache-2.0', 'https://github.com/rust-lang/cfg-if'],
  ['Big Shoulders, Gloock, Nunito', 'SIL Open Font License 1.1', 'https://fonts.google.com'],
];
/** Photos des fonds d'écran fournis avec l'app (licence Unsplash) */
const PHOTOS = 'Todd Turner, Meghna R, Explore with Joshua, Alexey Marchenko, Tim Arterbury, Ethan Dow, Tomasz Smal, Chris Lawton';
const libs = () => `<ul>${LIBS.map(([n, li, u]) => `<li><a href="${u}" rel="noopener">${n}</a> · ${li}</li>`).join('')}</ul>`;

const P = {
  privacy: {
    en: { slug: 'privacy/', kicker: 'Privacy', title: 'Privacy policy · Grwoth Interface', desc: 'What Grwoth Interface keeps on your PC, what it sends, to whom, and how to turn it off or have it deleted.', h1: 'Your <em>privacy</em>', lead: 'No account, no ads, no data sold. Here is what stays on your PC and what leaves it.',
      body: () => `<h2>What stays on your PC</h2><p>Your settings, notes, reminders, photos and app list. Grwoth listens for keyboard shortcuts and the mouse to open its menus: <b>what you type is neither recorded nor sent.</b></p><p><b>Clipboard history</b> is off until you turn it on. It stays in memory and disappears when Grwoth closes; only the texts you star are saved, on your PC. What an app marks as private, like a password manager, is skipped. <b>Text in a screenshot</b> is read by Windows on your PC.</p>
<h2>What we receive</h2>${ul([
  '<b>Statistics, once a day:</b> a random number, the app version, its language, and the country guessed from the connection.',
  '<b>Crash reports:</b> the place in the code and the type of error, with the same random number. No file names or paths.',
  '<b>Uninstalling:</b> the random number, the country, and your reasons if you choose to give them.',
  '<b>Reviews:</b> your rating, text, the name you choose, the date and a random number that limits reviews to one per PC. The rating, name, text and date are public.',
  '<b>Messages to the team:</b> what you write, your name, the app version and language, a random number that lets your app receive our reply, and your email if you gave it in an older version. Only the members of the Grwoth team who handle support can read your message, to answer you. Our replies appear in the app and leave our server after 120 days.',
  '<b>A scrambled code of your IP address,</b> to limit spam. We don’t store the plain address in our database.'])}
<p>To stop statistics and crash reports, turn off <b>Settings › General › Anonymous statistics</b>.</p>
<h2>Services the app contacts</h2><p>Only for the features you use. Like any website, they see your IP address.</p>${ul([
  '<b>GitHub:</b> looking for and downloading updates.', '<b>Netlify:</b> hosts our server (statistics, reviews, messages, announcements).', '<b>Open-Meteo:</b> the city of your weather widget.', '<b>Yahoo Finance:</b> the stocks you follow.', '<b>LRCLIB, Apple (iTunes) and Deezer:</b> the title and artist being played, for lyrics and covers.', '<b>MyMemory:</b> the text you translate, and your messages or reviews when our team translates them (without emails or phone numbers). When you open the translator, the text you last copied can be filled in and translated: Grwoth leaves it out if it looks like a password, a key or a card number, but this check is not perfect.', '<b>Google and DuckDuckGo:</b> the address of the sites in your shortcuts, for their icons, and your web searches.', '<b>ChatGPT, Claude, Gemini and other sites:</b> only if you open them. Their own rules apply.', '<b>Your calendar’s service (Google, Outlook…):</b> only if you paste its private address in the Agenda widget. The address stays on your PC, and Grwoth only reads the calendar. A backup of your setup may contain it: keep that file to yourself.', '<b>Microsoft:</b> if you use dictation or speak to Grwoth, Windows’ speech recognition processes your voice under Microsoft’s rules.'])}
<h2>Sending files to your phone</h2><p>Files go directly over your local network, never through our servers. They are not encrypted on the way: avoid public Wi-Fi.</p>
<h2>This website</h2><p>We count visits and downloads without cookies: page, language, country, type of device and the site you came from. Visitors are counted with a code that changes every day. If you arrive through a creator’s personal link (grwoth.io/name), we also keep a scrambled code of your internet connection for 3 days, only to know whether an install came from that link. The site is hosted by GitHub and loads its fonts from Google, so both see your IP address. Your language choice is kept in your browser.</p>
<h2>How long, and your rights</h2><p>This information is currently kept until it is no longer useful or until you ask us to delete it: there is no automatic deletion yet. You can ask to see, correct or delete what concerns you, or object to its use, at ${MAIL}. For statistics we only have a random number, so we may not be able to find yours. If you live in the European Union, you can also contact your data protection authority.</p>
<p>We use statistics and spam protection to keep the app working and improve it, and your messages to answer you. We don’t sell anything to anyone. GitHub and Netlify are based in the United States, so data may be processed there.</p>
<h2>Changes</h2><p>If this page changes, the date at the top changes too.</p>` },
    fr: { slug: 'fr/confidentialite/', kicker: 'Confidentialité', title: 'Confidentialité · Grwoth Interface', desc: 'Ce que Grwoth Interface garde sur ton PC, ce qu’il envoie, à qui, et comment le couper ou le faire effacer.', h1: 'Ta vie <em>privée</em>', lead: 'Pas de compte, pas de pub, aucune donnée vendue. Voici ce qui reste sur ton PC et ce qui en sort.',
      body: () => `<h2>Ce qui reste sur ton PC</h2><p>Tes réglages, notes, rappels, photos et la liste de tes applis. Grwoth écoute les raccourcis clavier et la souris pour ouvrir ses menus : <b>ce que tu tapes n’est ni enregistré ni envoyé.</b></p><p><b>L’historique du presse-papiers</b> est coupé tant que tu ne l’actives pas. Il reste en mémoire et disparaît quand Grwoth se ferme ; seuls les textes mis en favori sont enregistrés, sur ton PC. Ce qu’une appli marque comme privé, comme un gestionnaire de mots de passe, est ignoré. <b>Le texte d’une capture d’écran</b> est lu par Windows, sur ton PC.</p>
<h2>Ce qu’on reçoit</h2>${ul([
  '<b>Des statistiques, une fois par jour :</b> un numéro tiré au hasard, la version de l’app, sa langue et le pays deviné d’après la connexion.',
  '<b>Les plantages :</b> l’endroit du code et le type d’erreur, avec ce même numéro. Aucun nom ni chemin de fichier.',
  '<b>La désinstallation :</b> le numéro, le pays, et tes raisons si tu veux bien les donner.',
  '<b>Les avis :</b> ta note, ton texte, le nom que tu choisis, la date et un numéro au hasard qui limite à un avis par PC. La note, le nom, le texte et la date sont publics.',
  '<b>Les messages à l’équipe :</b> ce que tu écris, ton nom, la version et la langue de l’app, un numéro au hasard qui permet à ton app de recevoir notre réponse, et ton e-mail si tu l’as donné dans une ancienne version. Seules les personnes de l’équipe Grwoth qui s’occupent de l’aide peuvent lire ton message, pour te répondre. Nos réponses s’affichent dans l’app et partent de notre serveur au bout de 120 jours.',
  '<b>Un code brouillé de ton adresse IP,</b> pour limiter le spam. On n’enregistre pas l’adresse en clair dans notre base.'])}
<p>Pour couper les statistiques et les rapports de plantage : <b>Réglages › Général › Statistiques anonymes</b>.</p>
<h2>Les services que l’app contacte</h2><p>Seulement pour les fonctions que tu utilises. Comme n’importe quel site, ils voient ton adresse IP.</p>${ul([
  '<b>GitHub :</b> la recherche et le téléchargement des mises à jour.', '<b>Netlify :</b> héberge notre serveur (statistiques, avis, messages, annonces).', '<b>Open-Meteo :</b> la ville de ton widget Météo.', '<b>Yahoo Finance :</b> les valeurs que tu suis.', '<b>LRCLIB, Apple (iTunes) et Deezer :</b> le titre et l’artiste en cours, pour les paroles et les pochettes.', '<b>MyMemory :</b> le texte que tu traduis, et tes messages ou avis quand notre équipe les traduit (sans e-mail ni numéro de téléphone). À l’ouverture du traducteur, le dernier texte copié peut être repris et traduit : Grwoth l’écarte s’il ressemble à un mot de passe, une clé ou un numéro de carte, mais ce contrôle n’est pas parfait.', '<b>Google et DuckDuckGo :</b> l’adresse des sites de tes raccourcis, pour leur icône, et tes recherches web.', '<b>ChatGPT, Claude, Gemini et les autres sites :</b> seulement si tu les ouvres. Leurs propres règles s’appliquent.', '<b>Le service de ton agenda (Google, Outlook…) :</b> seulement si tu colles son adresse privée dans le widget Agenda. L’adresse reste sur ton PC, et Grwoth ne fait que lire l’agenda. Une sauvegarde de ta configuration peut la contenir : garde ce fichier pour toi.', '<b>Microsoft :</b> si tu utilises la dictée, la reconnaissance vocale de Windows traite ta voix selon les règles de Microsoft.'])}
<h2>L’envoi de fichiers vers ton téléphone</h2><p>Les fichiers passent directement par ton réseau, jamais par nos serveurs. Ils ne sont pas chiffrés en chemin : évite les Wi-Fi publics.</p>
<h2>Ce site</h2><p>On compte les visites et les téléchargements sans cookie : page, langue, pays, type d’appareil et site d’où tu viens. Les visiteurs sont comptés avec un code qui change chaque jour. Si tu arrives par le lien perso d’un créateur (grwoth.io/nom), on garde aussi pendant 3 jours un code brouillé de ta connexion internet, seulement pour savoir si une installation vient de ce lien. Le site est hébergé par GitHub et charge ses polices chez Google : les deux voient donc ton adresse IP. Ton choix de langue est gardé dans ton navigateur.</p>
<h2>Combien de temps, et tes droits</h2><p>Ces informations sont pour l’instant gardées tant qu’elles servent, ou jusqu’à ce que tu demandes leur effacement : il n’y a pas encore d’effacement automatique. Tu peux demander à voir, corriger ou effacer ce qui te concerne, ou t’opposer à son utilisation, à ${MAIL}. Pour les statistiques, on n’a qu’un numéro au hasard : on ne pourra peut-être pas retrouver le tien. Tu peux aussi contacter la <a href="https://www.cnil.fr" rel="noopener">CNIL</a>.</p>
<p>Les statistiques et la protection contre le spam servent à faire marcher l’app et à l’améliorer, et tes messages à te répondre. On ne vend rien à personne. GitHub et Netlify sont basés aux États-Unis : des données peuvent y être traitées.</p>
<h2>Changements</h2><p>Si cette page change, la date en haut change aussi.</p>` },
  },
  terms: {
    en: { slug: 'terms/', kicker: 'Terms', title: 'Terms of use and license · Grwoth Interface', desc: 'The rules for using Grwoth Interface: what you can do, what you can’t, updates, warranty and uninstalling.', h1: 'Terms of <em>use</em>', lead: 'Short and readable. By installing Grwoth Interface, you accept these rules.',
      body: () => `<h2>What Grwoth is</h2><p>Grwoth Interface is a free app that adds a dock, widgets and an island to Windows 10 and 11. It is an independent project, not affiliated with Microsoft, Apple or the other brands shown in it. Those names and logos belong to their owners.</p>
<h2>What you can do</h2>${ul(['Install and use Grwoth for free, on as many PCs as you like, at home or at work.', 'Show it in videos, streams, screenshots and articles, even if you earn money from them.', 'Share the link to grwoth.io.'])}
<h2>What you can’t do</h2>${ul(['Sell Grwoth, or offer a modified copy of it.', 'Put the installer on another download site or bundle it with other software without our written agreement. This protects people from fake copies.', 'Pretend to be Grwoth or its team.', 'Use Grwoth for anything illegal.'])}
<p>Grwoth’s code, name and logo stay the property of its author. The open-source components it uses keep <a href="/licenses/">their own licenses</a>, and nothing here limits the rights those licenses, or the law, give you.</p>
<h2>Updates</h2><p>Updates install by themselves. You can turn that off in <b>Settings › General</b>, but you will miss fixes. Before installing an update, Grwoth checks its digital signature.</p>
<h2>Outside services</h2><p>Weather, lyrics, stocks and translation come from other services. They can be wrong, change or stop. Don’t base a financial decision on what a widget shows.</p>
<h2>Your reviews and messages</h2><p>Your review is public. Stay respectful: we can hide a review that is insulting, illegal, or spam. You can ask us to delete yours.</p>
<h2>Warranty and responsibility</h2><p>Grwoth is free and provided as is. We work to keep it reliable, but we can’t promise it will be free of bugs or suit every PC. As far as the law allows, we are not responsible for losses caused by its use. <b>Nothing here removes the rights the law gives you as a consumer.</b></p>
<h2>Uninstalling</h2><p>Windows Settings › Apps › Grwoth Interface › Uninstall. You can stop using Grwoth at any time, for any reason.</p>
<h2>Wallpaper shop</h2><p>These terms cover the app. Paid wallpapers are sold separately, and payment goes through Whop.</p>
<h2>Contact and hosting</h2><p>Contact: ${MAIL}. Website hosted by GitHub, Inc., 88 Colin P. Kelly Jr. Street, San Francisco, CA 94107, USA. Reviews and messages server hosted by Netlify, Inc., USA.</p>` },
    fr: { slug: 'fr/conditions/', kicker: 'Conditions', title: 'Conditions d’utilisation et licence · Grwoth Interface', desc: 'Les règles pour utiliser Grwoth Interface : ce que tu peux faire ou non, les mises à jour, la garantie et la désinstallation.', h1: 'Conditions <em>d’utilisation</em>', lead: 'Court et lisible. En installant Grwoth Interface, tu acceptes ces règles.',
      body: () => `<h2>Ce qu’est Grwoth</h2><p>Grwoth Interface est une app gratuite qui ajoute un dock, des widgets et une île à Windows 10 et 11. C’est un projet indépendant, sans lien avec Microsoft, Apple ni les autres marques qui y apparaissent. Ces noms et logos appartiennent à leurs propriétaires.</p>
<h2>Ce que tu peux faire</h2>${ul(['Installer et utiliser Grwoth gratuitement, sur autant de PC que tu veux, chez toi ou au travail.', 'Le montrer dans des vidéos, des lives, des captures et des articles, même si tu gagnes de l’argent avec.', 'Partager le lien vers grwoth.io.'])}
<h2>Ce que tu ne peux pas faire</h2>${ul(['Vendre Grwoth, ou en proposer une copie modifiée.', 'Mettre l’installeur sur un autre site de téléchargement ou le regrouper avec d’autres logiciels sans notre accord écrit. Ça protège les gens des fausses copies.', 'Te faire passer pour Grwoth ou son équipe.', 'Utiliser Grwoth pour quelque chose d’illégal.'])}
<p>Le code, le nom et le logo de Grwoth restent la propriété de son auteur. Les composants open source gardent <a href="/fr/licences/">leurs propres licences</a>, et rien ici ne limite les droits que ces licences, ou la loi, te donnent.</p>
<h2>Les mises à jour</h2><p>Elles s’installent toutes seules. Tu peux les couper dans <b>Réglages › Général</b>, mais tu rateras des corrections. Avant d’installer une mise à jour, Grwoth vérifie sa signature numérique.</p>
<h2>Les services extérieurs</h2><p>La météo, les paroles, la bourse et la traduction viennent d’autres services. Ils peuvent se tromper, changer ou s’arrêter. Ne prends pas de décision financière d’après un widget.</p>
<h2>Tes avis et messages</h2><p>Ton avis est public. Reste respectueux : on peut masquer un avis insultant, illégal ou publicitaire. Tu peux demander l’effacement du tien.</p>
<h2>Garantie et responsabilité</h2><p>Grwoth est gratuit et fourni tel quel. On travaille pour qu’il soit fiable, mais on ne peut pas promettre qu’il n’aura aucun bug ni qu’il conviendra à tous les PC. Dans les limites de la loi, on n’est pas responsable des pertes liées à son utilisation. <b>Rien ici ne retire les droits que la loi te donne en tant que consommateur.</b></p>
<h2>Désinstaller</h2><p>Paramètres de Windows › Applications › Grwoth Interface › Désinstaller. Tu peux arrêter d’utiliser Grwoth quand tu veux, sans raison.</p>
<h2>La boutique de fonds d’écran</h2><p>Ces conditions concernent l’app. Les fonds d’écran payants sont vendus à part, et le paiement passe par Whop.</p>
<h2>Contact et hébergement</h2><p>Contact : ${MAIL}. Site hébergé par GitHub, Inc., 88 Colin P. Kelly Jr. Street, San Francisco, CA 94107, États-Unis. Serveur des avis et messages hébergé par Netlify, Inc., États-Unis.</p>` },
  },
  licenses: {
    en: { slug: 'licenses/', kicker: 'Licenses', title: 'Open-source licenses · Grwoth Interface', desc: 'The open-source components used by Grwoth Interface and their licenses.', h1: 'Open-source <em>licenses</em>', lead: 'Grwoth is built with these free components. Thank you to the people who make them.',
      body: () => `${libs()}<h2>Wallpaper photos</h2><p>From Unsplash, under its license: ${PHOTOS}.</p><p>The full text of each license is on the project’s page. The Windows libraries used to build the app are covered by the same licenses as windows-rs. If something is missing, write to ${MAIL}.</p>` },
    fr: { slug: 'fr/licences/', kicker: 'Licences', title: 'Licences open source · Grwoth Interface', desc: 'Les composants open source utilisés par Grwoth Interface et leurs licences.', h1: 'Licences <em>open source</em>', lead: 'Grwoth est construit avec ces composants libres. Merci à ceux qui les font.',
      body: () => `${libs()}<h2>Les photos des fonds d’écran</h2><p>Elles viennent d’Unsplash, sous sa licence : ${PHOTOS}.</p><p>Le texte complet de chaque licence est sur la page du projet. Les bibliothèques Windows utilisées pour fabriquer l’app ont les mêmes licences que windows-rs. S’il manque quelque chose, écris à ${MAIL}.</p>` },
  },
};
const UP = { en: 'Updated on', fr: 'Mis à jour le' }, BACK = { en: 'Back to the home page', fr: 'Retour à l’accueil' };
/** Noms des liens du bas de page, dans les 6 langues */
const NAMES = {
  privacy: { en: 'Privacy', fr: 'Confidentialité', es: 'Privacidad (EN)', it: 'Privacy (EN)', de: 'Datenschutz (EN)', zh: '隐私（英文）', ru: 'Конфиденциальность (EN)', pl: 'Prywatność (EN)', tr: 'Gizlilik (EN)' },
  terms: { en: 'Terms', fr: 'Conditions', es: 'Condiciones (EN)', it: 'Condizioni (EN)', de: 'Nutzungsbedingungen (EN)', zh: '使用条款（英文）', ru: 'Условия (EN)', pl: 'Regulamin (EN)', tr: 'Koşullar (EN)' },
  licenses: { en: 'Licenses', fr: 'Licences', es: 'Licencias (EN)', it: 'Licenze (EN)', de: 'Lizenzen (EN)', zh: '许可证（英文）', ru: 'Лицензии (EN)', pl: 'Licencje (EN)', tr: 'Lisanslar (EN)' },
};
const href = (k, l) => '/' + P[k][LANGS.includes(l) ? l : 'en'].slug;
module.exports = { LANGS, P, UP, BACK, NAMES, href };
