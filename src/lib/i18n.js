import { AR } from "../data/translations.js";
import { state } from "../state.js";

export const tr = t => (state.lang === "ar" ? AR[t] || t : t);

const fixed = [];

/* à appeler après le rendu des sections et avant celui des listes dynamiques */
export const collectStatic = () => {
  const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  let n;
  while ((n = w.nextNode())) {
    const node = n, k = n.data.replace(/\s+/g, " ").trim();
    if (AR[k] && !n.parentElement.closest("script,style")) fixed.push([v => { node.data = v; }, k]);
  }
  document.querySelectorAll("[aria-label]").forEach(e => {
    const k = e.getAttribute("aria-label");
    if (AR[k]) fixed.push([v => e.setAttribute("aria-label", v), k]);
  });
};

export const translateStatic = () => fixed.forEach(([set, k]) => set(tr(k)));
