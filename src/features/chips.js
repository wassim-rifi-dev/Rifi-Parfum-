/* famille affichée en haut de page : flacon, nom, notes, pastilles */
import { bottle } from "../components/bottle.js";
import { FAM } from "../data/families.js";
import { tr } from "../lib/i18n.js";
import { state } from "../state.js";

const chip = "chip h-11 w-11 cursor-pointer rounded-[50%] border-2 border-transparent bg-(--c) [box-shadow:inset_0_-6px_10px_rgba(0,0,0,.25)] aria-pressed:border-ink aria-pressed:[box-shadow:0_0_0_3px_var(--bg),0_0_0_5px_var(--gold)]";
const heroBottle = "relative h-auto w-1/2 animate-rise";

export const markChips = () =>
  document.querySelectorAll(".chip").forEach((c, j) => c.setAttribute("aria-pressed", j === state.cur));

export const writeFamily = () => {
  const f = FAM[state.cur];
  document.getElementById("famName").textContent = tr(f.n);
  document.getElementById("famNotes").textContent = tr(f.d);
};

export const show = i => {
  state.cur = i;
  if (state.hero) state.hero.set(i);
  else {
    const arch = document.getElementById("arch");
    const old = arch.querySelector("svg.bottle");
    if (old) old.remove();
    arch.insertAdjacentHTML("beforeend", bottle(FAM[i], heroBottle));
  }
  writeFamily();
  markChips();
};

export const drawChips = () => {
  document.getElementById("chips").innerHTML = FAM.map((f, i) => `<button class="${chip}" type="button" style="--c:${f.l}" aria-label="${tr(f.n)}" aria-pressed="false" data-i="${i}"></button>`).join("");
};

export const initChips = () => {
  document.getElementById("chips").addEventListener("click", e => {
    const b = e.target.closest(".chip");
    if (b) show(+b.dataset.i);
  });
  drawChips();
  show(0);
};
