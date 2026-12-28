/* bascule français / arabe */
import { translateStatic } from "../lib/i18n.js";
import { links } from "../lib/whatsapp.js";
import { state } from "../state.js";
import { drawChips, markChips, writeFamily } from "./chips.js";
import { drawPicker, pick } from "./picker.js";
import { drawRail } from "./rail.js";

const setLang = l => {
  state.lang = l;
  const h = document.documentElement, btn = document.getElementById("lang");
  h.lang = l;
  h.dir = l === "ar" ? "rtl" : "ltr";
  btn.textContent = l === "ar" ? "Français" : "العربية";
  btn.lang = l === "ar" ? "fr" : "ar";
  translateStatic();
  drawChips();
  drawRail();
  drawPicker();
  pick(state.pack);
  links();
  writeFamily();
  markChips();
  if (state.relabel) state.relabel();
};

export const initLanguage = () => {
  document.getElementById("lang").addEventListener("click", () => {
    setLang(state.lang === "ar" ? "fr" : "ar");
    try { localStorage.setItem("rifi-lang", state.lang); } catch (e) {}
  });
  links();
  if (state.lang === "ar") setLang("ar");
};
