/* ---------- Flacons 3D (les dessins restent en secours sans WebGL) ---------- */
import { tr } from "../lib/i18n.js";
import { state } from "../state.js";
import { labels } from "./bottle.js";
import { buildGallery } from "./gallery.js";
import { buildHero } from "./hero.js";
import { labelTex } from "./label.js";
import { shelfPhotos } from "./shelf.js";

export const start3d = () => {
  // avant de créer les scènes : la mise en page 3D doit être en place pour les mesures
  document.documentElement.classList.add("on3d");
  const { H, all, hold, start } = buildHero();
  const { R, rc, info, drawTypes } = buildGallery();
  const drawShelf = shelfPhotos(H, all, hold);

  const names = () => {
    H.ren.domElement.setAttribute("aria-label", tr("Flacon Rifi Parfum en 3D, à faire tourner"));
    rc.setAttribute("aria-label", tr("Galerie des six types de parfums. Flèches gauche et droite pour changer."));
  };
  state.relabel = () => {
    for (const [m, f] of labels) {
      m.map.dispose();
      m.map = m.emissiveMap = labelTex(f);
    }
    drawTypes(); info(); drawShelf(); names(); H.size(); R.size();
  };

  drawTypes(); info(); drawShelf(); names(); start(); H.run(); R.run();
};
