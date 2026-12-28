/* cartes des parfums (affichées sans 3D) et flèches */
import { bottle } from "../components/bottle.js";
import { FAM } from "../data/families.js";
import { tr } from "../lib/i18n.js";
import { reduce } from "../lib/motion.js";
import { msg, wa } from "../lib/whatsapp.js";
import { state } from "../state.js";

const arch = "relative flex aspect-[3/4.2] w-full items-end justify-center overflow-hidden rounded-[999px_999px_14px_14px] border-2 border-gold bg-[linear-gradient(#123129,var(--deep))] pb-[18px] before:pointer-events-none before:absolute before:inset-[12px_12px_auto] before:h-[calc(100%-24px)] before:rounded-[999px_999px_8px_8px] before:border before:border-[rgba(210,176,106,.35)] before:content-[''] [&_svg]:w-[44%]";

export const drawRail = () => {
  document.getElementById("rail").innerHTML = FAM.map(f => `<article class="flex snap-start flex-col gap-[14px]"><div class="${arch}">${bottle(f, "relative h-auto")}</div><h3 class="text-[24px]">${tr(f.n)}</h3><p class="m-0 text-[15px] text-mute">${tr(f.d)}</p><a class="text-[15px]" href="${wa(msg(f))}">${tr("Commander ce parfum")}</a></article>`).join("");
};

export const initRail = () => {
  const rail = document.getElementById("rail");
  drawRail();
  const step = d => rail.scrollBy({ left: d * (rail.firstElementChild.offsetWidth + 18), behavior: reduce ? "auto" : "smooth" });
  document.getElementById("prev").addEventListener("click", () => step(-1));
  document.getElementById("next").addEventListener("click", () => step(1));
  rail.addEventListener("keydown", e => {
    if (e.key === "ArrowRight") step(1);
    if (e.key === "ArrowLeft") step(-1);
  });
  document.getElementById("prev").addEventListener("click", () => state.turn && state.turn(-1));
  document.getElementById("next").addEventListener("click", () => state.turn && state.turn(1));
};
