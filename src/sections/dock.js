import { PHONE_URL } from "../lib/whatsapp.js";

/* bouton WhatsApp flottant (mobile) */
export const dock = () => `
<a class="btn invisible fixed end-4 bottom-4 z-[9] gap-2.5 opacity-0 [box-shadow:0_6px_24px_rgba(0,0,0,.45)] [transition:opacity_.25s] max720:[&.up]:visible max720:[&.up]:opacity-100" id="dock" data-wa href="${PHONE_URL}" aria-label="Commander sur WhatsApp"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" aria-hidden="true"><path d="M4 20l1.4-4.2A8 8 0 1 1 8.600 19Z"/><path d="M9 11h6M9 14h4" stroke-linecap="round"/></svg>WhatsApp</a>
`;

export const initDock = () => {
  const io = new IntersectionObserver(e => document.getElementById("dock").classList.toggle("up", !e[e.length - 1].isIntersecting));
  io.observe(document.getElementById("heroWa"));
};
