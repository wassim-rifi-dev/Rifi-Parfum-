import { PHONE_URL } from "../lib/whatsapp.js";

export const footer = () => `
<footer class="px-0 pt-16 pb-10 text-center max720:pb-[104px]">
<div class="mx-auto max-w-[1240px] px-5">
<svg class="mb-[18px] h-auto w-[min(340px,80vw)]" viewBox="0 0 398 226" role="img" aria-label="Rifi Parfum"><use href="#logoFull"/></svg>
<p class="m-0 mb-[26px] text-center font-ar text-[26px] leading-[1.3] text-gold" lang="ar" dir="rtl">أثرٌ يبقى بعد رحيلك</p>
<div class="flex flex-wrap justify-center gap-3"><a class="btn" data-wa href="${PHONE_URL}">WhatsApp 06 77 28 25 26</a><a class="btn btn-ghost" href="https://www.instagram.com/rifi.parfum/">@rifi.parfum sur Instagram</a></div>
<p class="mx-0 mt-[22px] mb-1.5 text-mute">Parfums pour homme, livraison disponible</p>
</div>
</footer>
`;
