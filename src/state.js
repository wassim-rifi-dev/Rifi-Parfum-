let lang = "fr";
try {
  lang = localStorage.getItem("rifi-lang") || ((navigator.language || "").startsWith("ar") ? "ar" : "fr");
} catch (e) {}

/* valeurs partagées et modifiées par plusieurs modules */
export const state = {
  lang,
  cur: 0,       // famille affichée en haut de page
  pack: 2,      // offre choisie
  hero: null,   // flacon 3D de l'accueil
  turn: null,   // rotation de la galerie 3D
  relabel: null // redessine la 3D au changement de langue
};
