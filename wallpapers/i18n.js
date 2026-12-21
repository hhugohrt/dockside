/* Traduction anglaise du site.
   Le site est écrit en français ; en anglais, ce fichier remplace les textes à l'affichage.
   Langue : ?lang=en ou ?lang=fr dans l'adresse, sinon le dernier choix du visiteur,
   sinon la langue de son navigateur (français → FR, tout le reste → EN).
   À charger juste après data.js. */
const LANG = (() => {
  const q = new URLSearchParams(location.search).get("lang");
  if (q === "en" || q === "fr") { try { localStorage.setItem("gw-lang", q); } catch (e) {} return q; }
  try { const s = localStorage.getItem("gw-lang"); if (s === "en" || s === "fr") return s; } catch (e) {}
  return /^fr\b/i.test(navigator.language || "") ? "fr" : "en";
})();

/* ---------- Bouton FR / EN dans la barre du haut ---------- */
(() => {
  const right = document.querySelector(".nav-right"); if (!right) return;
  const b = document.createElement("button");
  b.className = "lang-btn"; b.type = "button";
  b.textContent = LANG === "en" ? "FR" : "EN";
  b.setAttribute("aria-label", LANG === "en" ? "Passer en français" : "Switch to English");
  b.dataset.noTr = "";
  b.onclick = () => { const to = LANG === "en" ? "fr" : "en"; try { localStorage.setItem("gw-lang", to); } catch (e) {}
    const u = new URL(location.href); u.searchParams.set("lang", to); location.href = u.toString(); };
  right.prepend(b);
})();

if (LANG === "en") (() => {
  /* ---------- Données : noms, descriptions, questions ---------- */
  const NAMES = {saphir:"Sapphire", amethyste:"Amethyst", eclat:"Spark", ambre:"Amber", jade:"Jade",
    emeraude:"Emerald", argent:"Silver", minuit:"Midnight", rubis:"Ruby", onyx:"Onyx"};
  WALLS.forEach(w => { if (NAMES[w.id]) w.name = NAMES[w.id]; });
  const PK = {
    cristal: ["Crystal", "Glowing ribbons of glass on a black background. Blue, violet, amber and jade."],
    velours: ["Velvet", "Veils of soft, silky light. Emerald, silver, midnight, ruby and onyx."]
  };
  PACKS.forEach(p => { if (PK[p.id]) { p.name = PK[p.id][0]; p.desc = PK[p.id][1]; } });
  FAQ.splice(0, FAQ.length,
    ["Will the wallpapers fit my screen?", "Yes. They're 6K in 16:9, the shape of the vast majority of screens. On a screen with a different shape, your computer crops them automatically."],
    ["Do I need to install an app?", "No. They're simple image files: you set them as your wallpaper like any photo."],
    ["Can I try before buying?", "Yes. The “Try full screen” button shows any wallpaper across your whole screen so you can judge how it looks."],
    ["Can I use them on my phone?", "Yes: set the image as your wallpaper and your phone crops it automatically."],
    ["Do the collections get new wallpapers?", "Sometimes. When a collection grows, its buyers get the new ones for free."],
    ["How does payment work?", "Payment is secured by Whop, a platform for selling digital products. You pay once, with no subscription."],
    ["How do I get my wallpapers?", "Right after payment, your files are ready to download in your Whop account (created automatically with your email). You can download them again whenever you like."],
    ["What's the file quality?", "Every wallpaper comes as a lossless PNG in 6K (6144 × 3456 pixels), sharp even on Retina and 5K displays."],
    ["Can I get a refund?", "If a file doesn't suit you or causes a problem, write to us within 14 days of purchase and we'll find a solution."]
  );

  /* ---------- Textes fixes ---------- */
  const D = {
    "Grwoth Wallpapers — Fonds d'écran pour Mac et PC": "Grwoth Wallpapers — Wallpapers for Mac and PC",
    "Des fonds d'écran originaux pour Mac et PC, en haute définition, sans filigrane. Achat unique, à vous pour toujours.": "Original wallpapers for Mac and PC, in high definition, with no watermark. Buy once, yours forever.",
    "Fonds d'écran originaux en 6K pour Mac et PC. Paiement unique, téléchargement immédiat.": "Original 6K wallpapers for Mac and PC. One-time payment, instant download.",
    // Barre du haut et navigation
    "Collections": "Collections", "Avant / après": "Before / after", "Galerie": "Gallery", "Formules": "Pricing", "Aide": "Help",
    "Acheter": "Buy", "Accueil": "Home", "Navigation principale": "Main navigation", "Ouvrir le panier": "Open bag",
    "Cristal": "Crystal", "Velours": "Velvet", "Tous les packs": "All packs",
    "Saphir": "Sapphire", "Améthyste": "Amethyst", "Éclat": "Spark", "Ambre": "Amber", "Émeraude": "Emerald",
    "Argent": "Silver", "Minuit": "Midnight", "Rubis": "Ruby",
    // Accroche
    "Un bureau qui vous ressemble.": "A desktop that feels like you.",
    "Des fonds d'écran originaux pour Mac et PC. À partir de": "Original wallpapers for Mac and PC. From",
    "Essayer en plein écran": "Try full screen",
    "Fond d'écran précédent": "Previous wallpaper", "Fond d'écran suivant": "Next wallpaper",
    "Mettre en pause": "Pause", "Lecture": "Play",
    // Packs
    "Deux packs.": "Two packs.", "Une ambiance chacun.": "One mood each.",
    "En savoir plus": "Learn more", "Nouveau": "New", "Nouveau pack": "New pack", "Pack": "Pack", "Offre complète": "Complete bundle",
    // Avant / après
    "Faites glisser.": "Drag.", "Voyez la différence.": "See the difference.",
    "D'un côté, un fond par défaut. De l'autre,": "On one side, a default wallpaper. On the other,",
    "Par défaut": "Default", "Avec": "With",
    "Comparer avant et après": "Compare before and after", "Choisir le fond d'écran à comparer": "Choose the wallpaper to compare",
    // Galerie
    "Chaque fond d'écran.": "Every wallpaper.", "En grand.": "Up close.", "Tout": "All",
    "Filtrer par collection": "Filter by collection", "Précédent": "Previous", "Suivant": "Next",
    // Pourquoi
    "Pourquoi": "Why", "La collection": "The collection", "fonds d'écran originaux.": "original wallpapers.",
    "En 6K (6144 × 3456), au format PNG sans perte.": "In 6K (6144 × 3456), as lossless PNG.",
    "Zéro filigrane.": "Zero watermark.", "Pas de logo, pas de pub, pas de compte à créer.": "No logo, no ads, no account to create.",
    "Payé une fois.": "Pay once.", "Vous achetez, c'est à vous. Jamais d'abonnement.": "Buy it, it's yours. Never a subscription.",
    "Essayez avant.": "Try first.", "Affichez n'importe quel fond en plein écran pour juger du rendu.": "Show any wallpaper full screen to see how it looks.",
    "Essayer": "Try it", "Nouveautés offertes.": "Free additions.",
    "Une collection s'agrandit ? Vous recevez la suite.": "When a collection grows, you get the new ones.",
    // Formules
    "Quelle formule": "Which option", "vous convient ?": "is right for you?",
    "Un pack": "One pack", "Une ambiance, cinq fonds d'écran assortis.": "One mood, five matching wallpapers.",
    "le pack": "per pack", "Choisir": "Choose", "Voir les packs": "See the packs",
    "PNG 6K, sans filigrane": "6K PNG, no watermark", "Ajouts à la collection offerts": "Free collection additions",
    "Un seul pack au choix": "One pack of your choice", "Le meilleur choix": "Best value",
    "Les deux packs réunis, pour moins cher.": "Both packs together, for less.",
    "une fois": "one-time", "· au lieu de": "· instead of", "fonds d'écran": "wallpapers",
    "Ajouts aux collections offerts": "Free collection additions",
    "Les 2 packs : Cristal et Velours": "Both packs: Crystal and Velvet",
    // Étapes
    "De l'achat à votre bureau.": "From checkout to your desktop.", "En deux minutes.": "In two minutes.",
    "Choisissez.": "Choose.", "Un pack, ou tous les packs d'un coup.": "One pack, or all of them at once.",
    "Téléchargez.": "Download.", "Vos fichiers sont disponibles aussitôt sur Whop.": "Your files are ready on Whop right away.",
    "Profitez.": "Enjoy.", "Définissez l'image comme fond d'écran.": "Set the image as your wallpaper.",
    ": Réglages Système › Fond d'écran": ": System Settings › Wallpaper",
    ": clic droit sur le bureau › Personnaliser": ": right-click the desktop › Personalize",
    // FAQ et fin
    "Questions fréquentes.": "Frequently asked questions.", "Questions fréquentes": "FAQ",
    "Retrouver mes téléchargements": "Find my downloads", "Contacter l'assistance": "Contact support",
    "La prochaine collection": "The next collection", "arrive bientôt.": "is coming soon.",
    "Laissez votre e-mail pour la découvrir en premier.": "Leave your email to see it first.",
    "Votre e-mail": "Your email", "Adresse e-mail": "Email address", "Me prévenir": "Notify me",
    "Un e-mail par nouvelle collection. Rien d'autre.": "One email per new collection. Nothing else.",
    // Pied de page
    "Les prix indiqués sont TTC. Paiement unique, sans abonnement.": "Prices include VAT. One-time payment, no subscription.",
    "Les écrans présentés sur cette page sont des illustrations.": "The screens shown on this page are illustrations.",
    "Les prix indiqués sont TTC. Paiement unique, sans abonnement. Le paiement et la livraison des fichiers sont assurés par Whop.": "Prices include VAT. One-time payment, no subscription. Payment and file delivery are handled by Whop.",
    "Mes téléchargements": "My downloads", "Remboursements": "Refunds", "À propos": "About",
    "Conditions de vente": "Terms of sale", "Confidentialité": "Privacy", "Mentions légales": "Legal notice",
    ". Tous droits réservés.": ". All rights reserved.",
    // Panier
    "Panier": "Bag", "Fermer le panier": "Close bag", "Votre panier est vide.": "Your bag is empty.",
    "Voir les collections": "See the collections", "Ajouter le pack": "Add pack", "Supprimer": "Remove",
    "Tout prendre": "Get everything", "Total": "Total", "Payer": "Checkout", "Dans le panier": "In your bag",
    "Paiement unique et sécurisé avec Whop · téléchargement immédiat après l'achat.": "One-time, secure payment with Whop · instant download after purchase.",
    "tous": "all", "les packs.": "packs.", "tout": "everything",
    "« Tous les packs » coûte moins cher :": "“All packs” costs less:",
    "Tous les packs ajoutés au panier.": "All packs added to your bag.",
    "Page à venir.": "Page coming soon.", "Paiement bientôt disponible.": "Payment available soon.",
    "Merci ! (aperçu : l'inscription n'est pas encore branchée)": "Thanks! (preview: sign-up isn't connected yet)",
    // Agrandissement, plein écran
    "Aperçu du fond d'écran": "Wallpaper preview", "Plein écran": "Full screen", "Fermer": "Close",
    "Quitter le plein écran": "Exit full screen",
    // Page d'un pack
    "Galerie ": "Gallery", "Voir les fonds d'écran": "See the wallpapers",
    "Choisir le fond d'écran affiché": "Choose the wallpaper shown",
    "Cliquez sur un fond d'écran pour le voir en grand.": "Click a wallpaper to see it full size.",
    "· PNG 6K ·": "· 6K PNG ·", "une seule fois": "one-time",
    "Ce que vous recevez.": "What you get.", "Contenu": "Contents", "Format": "Format", "PNG sans perte": "Lossless PNG",
    "Résolution": "Resolution", "Poids": "File size", "Environ 10 Mo par image": "About 10 MB per image",
    "Compatible": "Works with", "Mac et PC, écrans Retina, 4K et 5K": "Mac and PC, Retina, 4K and 5K displays",
    "Filigrane": "Watermark", "Aucun": "None", "Livraison": "Delivery",
    "Téléchargement immédiat, dans votre compte Whop": "Instant download, in your Whop account", "Paiement": "Payment",
    "Installé en trente secondes.": "Set up in thirty seconds.", "Sur Mac": "On Mac", "Sur Windows": "On Windows",
    "Téléchargez le fichier depuis votre compte Whop.": "Download the file from your Whop account.",
    "Ouvrez": "Open", "Réglages Système › Fond d'écran": "System Settings › Wallpaper",
    "Cliquez sur": "Click", "Ajouter une photo": "Add Photo", "et choisissez l'image.": "and choose the image.",
    "Faites un": "", "clic droit": "Right-click", "sur l'image.": "the image.",
    "Choisissez": "Choose", "Définir comme arrière-plan du Bureau": "Set as desktop background",
    "Ce qu'il contient.": "What's inside.", "Voir le pack": "See the pack", "Tous les packs ": "All packs",
    "Tout, pour moins cher.": "Everything, for less.",
    "Paiement sécurisé par Whop · téléchargement immédiat": "Secure payment by Whop · instant download",
    // Page merci
    "Merci pour votre achat.": "Thank you for your purchase.",
    "Vos fonds d'écran en 6K sont prêts à être téléchargés.": "Your 6K wallpapers are ready to download.",
    "Ouvrez votre compte": "Open your", "avec l'e-mail utilisé pour le paiement.": "account with the email you paid with.",
    "Dans vos achats, téléchargez les fichiers PNG de votre pack.": "In your purchases, download your pack's PNG files.",
    "Définissez l'image comme fond d'écran. C'est tout.": "Set the image as your wallpaper. That's it.",
    "Ouvrir mes téléchargements": "Open my downloads", "Retour à la boutique": "Back to the shop"
  };

  /* ---------- Textes qui contiennent un nom, un prix ou un nombre ---------- */
  const R = [
    [/^Merci — (.+)$/, "Thank you — $1"],
    [/^Tous les packs — (.+)$/, "All packs — $1"],
    [/^Les 2 packs réunis : (.+)\.$/, "Both packs together: $1."],
    [/^Pack (.+) ajouté au panier\.$/, "$1 Pack added to your bag."],
    [/^Les deux packs ensemble : « Tous les packs » à (.+), c'est moins cher\.$/, "Both packs together: “All packs” for $1 costs less."],
    [/^Pour (.+) de plus, obtenez$/, "For $1 more, get"],
    [/^pour (.+)\.$/, "for $1."],
    [/^Acheter · (.+)$/, "Buy · $1"],
    [/^Tout prendre · (.+)$/, "Get everything · $1"],
    [/^Les packs (.+) and (.+) réunis\. (.+) pour (.+) au lieu de (.+)\.$/, "The $1 and $2 packs together. $3 for $4 instead of $5."],
    [/^Les (\d+) packs réunis : (.+)\.$/, "All $1 packs together: $2."],
    [/^Les (\d+) wallpapers\.$/, "All $1 wallpapers."],
    [/^Prenez aussi (.+)\.$/, "Get $1 too."],
    [/^Le pack (.+)\.$/, "The $1 pack."],
    [/^(.+) en 6K\. (.+), une seule fois\.$/, "$1 in 6K. $2, one-time."],
    [/^(.+) une seule fois, sans abonnement$/, "$1 one-time, no subscription"],
    [/^(\d+ wallpapers?) : (.+)$/, "$1: $2"],
    [/^Voir (.+) en grand$/, "View $1 full size"],
    [/^Fonds d'écran de (.+)$/, "$1 wallpapers"],
    [/^Voir (.+)$/, "See $1"],
    [/^(.+) · Pack (.+)$/, "$1 · $2 Pack"],
    [/^· Pack (.+)$/, "· $1 Pack"],
    [/^Pack (.+?) · (.+)$/, "$1 Pack · $2"],
    [/^Pack (.+)$/, "$1 Pack"]
  ];
  // Prix « 2,99 € » → « €2.99 », nombres de fonds d'écran, « et » entre deux noms
  const NAME_LIST = [...WALLS.map(w => w.name), ...PACKS.map(p => p.name)].map(s => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|");
  const AND = new RegExp(`(${NAME_LIST}) et (${NAME_LIST})`, "g");
  function base(s){
    return s.replace(/(\d+),(\d{2})\s?€/g, "€$1.$2")
            .replace(/(\d+) fonds d'écran/g, "$1 wallpapers").replace(/(\d+) fond d'écran/g, "$1 wallpaper")
            .replace(AND, "$1 and $2");
  }
  function tr(s){
    if (Object.prototype.hasOwnProperty.call(D, s)) return D[s];
    const b = base(s);
    if (Object.prototype.hasOwnProperty.call(D, b)) return D[b];
    for (const [re, to] of R) if (re.test(b)) return b.replace(re, to);
    return b;
  }
  function trText(node){
    const v = node.nodeValue, t = v.trim(); if (!t || !/[A-Za-zÀ-ÿ€]/.test(t)) return;
    const out = tr(t); if (out === t) return;
    const n = v.replace(t, out); if (n !== v) node.nodeValue = n;
  }
  const ATTRS = ["aria-label", "title", "placeholder", "alt"];
  function trAttrs(el){
    if (el.hasAttribute && el.hasAttribute("data-no-tr")) return;
    ATTRS.forEach(a => { const v = el.getAttribute && el.getAttribute(a); if (v) { const o = tr(v.trim()); if (o !== v) el.setAttribute(a, o); } });
  }
  function walk(root){
    if (root.nodeType === 3) { if (!root.parentElement || !root.parentElement.closest("script,style,[data-no-tr]")) trText(root); return; }
    if (root.nodeType !== 1 || root.matches("script,style,[data-no-tr]")) return;
    trAttrs(root);
    const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT | NodeFilter.SHOW_ELEMENT, {
      acceptNode: n => n.nodeType === 1 && n.matches("script,style,[data-no-tr]") ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT });
    let n; while ((n = w.nextNode())) n.nodeType === 3 ? trText(n) : trAttrs(n);
  }

  document.documentElement.lang = "en";
  const md = document.querySelector('meta[name="description"]'); if (md) md.content = tr(md.content);
  walk(document.body);
  // Textes ajoutés ou changés ensuite par les pages (panier, carrousel, notifications…)
  new MutationObserver(ms => ms.forEach(m => {
    if (m.type === "characterData") trText(m.target);
    else if (m.type === "attributes") trAttrs(m.target);
    else m.addedNodes.forEach(walk);
  })).observe(document.body, {subtree:true, childList:true, characterData:true, attributes:true, attributeFilter:ATTRS});
  const titleEl = document.querySelector("title");
  const fixTitle = () => { const o = tr(document.title); if (o !== document.title) document.title = o; };
  if (titleEl) new MutationObserver(fixTitle).observe(titleEl, {childList:true, characterData:true, subtree:true});
  fixTitle();
})();
