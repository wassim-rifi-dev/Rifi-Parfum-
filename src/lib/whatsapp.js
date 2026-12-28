import { state } from "../state.js";
import { tr } from "./i18n.js";

export const PHONE_URL = "https://wa.me/212677282526";

export const wa = t => PHONE_URL + "?text=" + encodeURIComponent(t);

export const msg = f =>
  state.lang === "ar"
    ? `السلام عليكم، أريد طلب عطر «${tr(f.n)}» من ريفي للعطور. مدينتي: `
    : `Bonjour Rifi Parfum, je veux commander le parfum « ${f.n} ». Ma ville : `;

export const askFor = f => { document.getElementById("askWa").href = wa(msg(f)); };

export const links = () =>
  document.querySelectorAll("[data-wa]").forEach(a => {
    a.href = wa(state.lang === "ar" ? "السلام عليكم، أريد طلب عطر من ريفي للعطور." : "Bonjour Rifi Parfum, je veux commander un parfum.");
  });
