/* choix de l'offre 1, 2 ou 3 parfums */
import { bottle } from "../components/bottle.js";
import { FAM } from "../data/families.js";
import { PACK } from "../data/packs.js";
import { tr } from "../lib/i18n.js";
import { wa } from "../lib/whatsapp.js";
import { state } from "../state.js";

const button = "min-h-12 cursor-pointer rounded-[999px] border-[1.5px] border-gold bg-transparent px-[22px] py-0 font-ui text-[17px] font-medium leading-[normal] text-ink aria-pressed:bg-gold aria-pressed:text-[#13110B]";

const label = o => o.q + " parfum" + (o.q > 1 ? "s" : "");

export const drawPicker = () => {
  document.getElementById("picker").innerHTML = PACK.map((o, i) => `<button class="${button}" type="button" data-i="${i}" aria-pressed="false">${tr(label(o))}</button>`).join("");
};

export const pick = i => {
  state.pack = i;
  const o = PACK[i], ar = state.lang === "ar";
  document.getElementById("packWa").href = wa(ar
    ? `السلام عليكم، أريد عرض ${tr(label(o))} بـ ${o.p} درهم. مدينتي: `
    : `Bonjour Rifi Parfum, je veux l'offre ${label(o)} à ${o.p} DH. Ma ville : `);
  document.querySelectorAll("#picker button").forEach((b, j) => b.setAttribute("aria-pressed", j === i));
  document.getElementById("price").textContent = o.p;
  const full = o.q * 35;
  document.getElementById("save").textContent = o.q > 1
    ? (ar ? `بدل ${full} درهم، أي توفّر ${full - o.p} دراهم.` : `Au lieu de ${full} DH, soit ${full - o.p} DH d'économie.`)
    : tr("Le prix d'un flacon à l'unité.");
  [...document.getElementById("shelf").children].forEach((s, j) => s.classList.toggle("off", j >= o.q));
};

export const initPicker = () => {
  document.getElementById("shelf").innerHTML = [1, 2, 4].map(i => bottle(FAM[i])).join("");
  drawPicker();
  document.getElementById("picker").addEventListener("click", e => {
    const b = e.target.closest("button");
    if (b) pick(+b.dataset.i);
  });
  pick(state.pack);
};
