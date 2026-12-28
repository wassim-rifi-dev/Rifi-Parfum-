import sprite from "./components/logo-sprite.svg?raw";
import { initChips, show } from "./features/chips.js";
import { initLanguage } from "./features/language.js";
import { hideLoader, initLoader } from "./features/loader.js";
import { initPicker } from "./features/picker.js";
import { initRail } from "./features/rail.js";
import { collectStatic } from "./lib/i18n.js";
import { commander } from "./sections/commander.js";
import { dock, initDock } from "./sections/dock.js";
import { footer } from "./sections/footer.js";
import { hero } from "./sections/hero.js";
import { nav } from "./sections/nav.js";
import { offres } from "./sections/offres.js";
import { parfums } from "./sections/parfums.js";
import { state } from "./state.js";

document.body.insertAdjacentHTML("afterbegin", sprite + nav() + hero() + parfums() + offres() + commander() + footer() + dock());

// l'ordre compte : textes fixes d'abord, listes dynamiques ensuite
initLoader();
collectStatic();
initChips();
initRail();
initPicker();
initLanguage();
initDock();

// la page est construite en JS : on rejoue l'ancre de l'URL
if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView({ behavior: "instant" });

/* retour aux dessins SVG si la 3D échoue */
const plain = () => {
  state.hero = null;
  state.relabel = null;
  state.turn = null;
  document.documentElement.classList.remove("on3d");
  document.querySelectorAll("#top>canvas,#parfums>canvas").forEach(c => c.remove());
  show(state.cur);
};

const fonts = document.fonts
  ? Promise.race([
      Promise.all([document.fonts.load("60px Marcellus"), document.fonts.load('700 60px "Aref Ruqaa"', "عطر"), document.fonts.load('500 42px "Reem Kufi"', "عطر")]),
      new Promise(r => setTimeout(r, 2500))
    ])
  : Promise.resolve();

fonts
  .catch(() => {})
  .then(() => import("./three/start.js"))
  .then(({ start3d }) => start3d())
  .catch(e => { console.error(e); plain(); })
  .finally(hideLoader);
