/* Données partagées par toutes les pages (accueil, pages des packs, merci). */
/* ============ À modifier facilement ============ */
const CONFIG = {
  boutique: "Grwoth Wallpapers",
  prixPack: 2.99,      // prix d'un pack
  prixPass: 4.99,      // prix de « Tous les packs »
  devise: "€",
  // Liens de paiement Whop : colle ici le lien « checkout » de chaque produit Whop
  // (ex. "https://whop.com/checkout/plan_XXXXXXXX"). Vide = bouton « bientôt disponible ».
  whop: {
    cristal: "https://whop.com/checkout/plan_RQI50mF4VE3Dx",
    velours: "https://whop.com/checkout/plan_6CjZoMgfmsBS9",
    tous: "https://whop.com/checkout/plan_eKSy0W1PkMzmX"
  },
  // Page où les clients retrouvent leurs achats (leur compte Whop)
  compteWhop: "https://whop.com/",
  defilement: 6        // secondes entre deux fonds d'écran dans l'accroche
};
const WALLS = [
  {id:"saphir",    name:"Saphir",    pack:"cristal", c1:"#2f6bff", c2:"#0a1d7a", fichier:true},
  {id:"amethyste", name:"Améthyste", pack:"cristal", c1:"#a46bff", c2:"#3e137a", fichier:true},
  {id:"eclat",     name:"Éclat",     pack:"cristal", c1:"#3a7bff", c2:"#061a5c", fichier:true},
  {id:"ambre",     name:"Ambre",     pack:"cristal", c1:"#ffae5c", c2:"#5a3418", fichier:true},
  {id:"jade",      name:"Jade",      pack:"cristal", c1:"#2fe0a0", c2:"#0a5a3c", fichier:true},
  {id:"emeraude",  name:"Émeraude",  pack:"velours", c1:"#2fbf7a", c2:"#0c3d26", fichier:true},
  {id:"argent",    name:"Argent",    pack:"velours", c1:"#d9d9de", c2:"#3a3a3e", fichier:true},
  {id:"minuit",    name:"Minuit",    pack:"velours", c1:"#8fa4d4", c2:"#141c33", fichier:true},
  {id:"rubis",     name:"Rubis",     pack:"velours", c1:"#ff4a4a", c2:"#6a0c12", fichier:true},
  {id:"onyx",      name:"Onyx",      pack:"velours", c1:"#a0a0a5", c2:"#1a1a1c", fichier:true}
];
const PACKS = [
  {id:"cristal", name:"Cristal", desc:"Des rubans de verre lumineux sur fond noir. Bleu, violet, ambre et jade."},
  {id:"velours", name:"Velours", desc:"Des voiles de lumière douce et soyeuse. Émeraude, argent, nuit, rubis et onyx.", nouveau:true}
];
const FAQ = [
  ["Les fonds d'écran s'adaptent-ils à mon écran ?", "Oui. Ils sont en 6K au format 16:9, celui de la grande majorité des écrans. Sur un écran d'une autre forme, votre ordinateur les recadre automatiquement."],
  ["Faut-il installer une application ?", "Non. Ce sont de simples fichiers image : vous les définissez comme fond d'écran, comme n'importe quelle photo."],
  ["Puis-je essayer avant d'acheter ?", "Oui. Le bouton « Essayer en plein écran » affiche n'importe quel fond d'écran sur tout votre écran, pour juger du rendu."],
  ["Puis-je les mettre sur mon téléphone ?", "Oui : choisissez l'image comme fond d'écran, votre téléphone la recadre automatiquement."],
  ["Les collections reçoivent-elles des nouveautés ?", "Parfois. Quand une collection s'agrandit, ses acheteurs reçoivent la suite gratuitement."],
  ["Comment se passe le paiement ?", "Le paiement est sécurisé par Whop, une plateforme de vente de produits numériques. Vous payez une seule fois, sans abonnement."],
  ["Comment je reçois mes fonds d'écran ?", "Juste après le paiement, vos fichiers sont disponibles au téléchargement dans votre compte Whop (créé automatiquement avec votre e-mail). Vous pouvez les retélécharger quand vous voulez."],
  ["Quelle est la qualité des fichiers ?", "Chaque fond d'écran est livré en PNG sans perte, en 6K (6144 × 3456 pixels), net même sur les écrans Retina et 5K."],
  ["Puis-je être remboursé ?", "Si un fichier ne vous convient pas ou pose problème, écrivez-nous dans les 14 jours suivant l'achat et nous trouverons une solution."]
];
/* =============================================== */

const fmt = n => n.toFixed(2).replace(".", ",") + " " + CONFIG.devise;
const $ = s => document.querySelector(s);
const packById = id => PACKS.find(p => p.id === id);
PACKS.forEach(p => { p.items = WALLS.filter(w => w.pack === p.id); p.count = p.items.length; });
const TOTAL = WALLS.length;
// Fond d'écran pas encore prêt : on affiche un dégradé de ses deux couleurs à la place.
// Quand l'image existe, mettre  fichier:true  sur la ligne du fond d'écran dans WALLS.
const PH = {};
function src(id){
  const w = WALLS.find(x => x.id === id);
  if (w && w.fichier) return "images/" + id + ".webp";
  if (!PH[id]) { const c1 = w ? w.c1 : "#333", c2 = w ? w.c2 : "#111";
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1920" height="1080"><defs><linearGradient id="a" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${c1}"/><stop offset="1" stop-color="${c2}"/></linearGradient><radialGradient id="b" cx=".75" cy=".3" r=".7"><stop offset="0" stop-color="#fff" stop-opacity=".25"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient></defs><rect width="1920" height="1080" fill="url(#a)"/><rect width="1920" height="1080" fill="url(#b)"/></svg>`;
    PH[id] = "data:image/svg+xml," + encodeURIComponent(svg); }
  return PH[id];
}
function pic(id, alt){ const i = new Image(); i.src = src(id); i.alt = alt || ""; i.decoding = "async"; return i; }
const plural = n => n + (n > 1 ? " fonds d'écran" : " fond d'écran");
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
const dot = w => `linear-gradient(135deg,${w.c1},${w.c2})`;
function setTheme(w){ document.documentElement.style.setProperty("--c1", w.c1); document.documentElement.style.setProperty("--c2", w.c2); }

// Envoie vers le paiement Whop du produit choisi ("pass" = tous les packs)
function buy(id){
  const url = CONFIG.whop[id === "pass" ? "tous" : id];
  if (url) { location.href = url; return; }
  if (window.toast) toast("Paiement bientôt disponible."); else alert("Paiement bientôt disponible.");
}
