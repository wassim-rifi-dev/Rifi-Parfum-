import { PHONE_URL } from "../lib/whatsapp.js";

const shelf = "flex min-h-[300px] items-end justify-center gap-[14px] border-b-2 border-gold pb-1.5 max820:min-h-[220px] [&>*]:h-auto [&>*]:w-[clamp(76px,11vw,140px)] [&>*]:[transition:translate_.5s_cubic-bezier(.2,.7,.2,1),opacity_.4s] [&>.off]:translate-y-3 [&>.off]:opacity-[.12]";

export const offres = () => `
<section id="offres" class="px-0 py-[88px]">
<div class="mx-auto grid max-w-[1240px] grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] items-center gap-12 px-5 max820:grid-cols-1">
<div>
<h2 class="text-[length:clamp(32px,4.4vw,52px)]">Plus vous en prenez, moins vous payez.</h2>
<div class="mx-0 my-[26px] flex flex-wrap gap-2.5" id="picker" role="group" aria-label="Nombre de parfums"></div>
<div class="font-head text-[length:clamp(72px,12vw,140px)] leading-none text-gold2" aria-live="polite"><span id="price">35</span><small class="ms-2 text-[.32em] text-mute">DH</small></div>
<p class="mt-2.5 min-h-7 text-mute" id="save"></p>
<a class="btn mt-[14px]" id="packWa" href="${PHONE_URL}">Commander ce pack</a>
</div>
<div class="${shelf}" id="shelf" aria-hidden="true"></div>
</div>
</section>
`;
