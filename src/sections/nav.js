import { PHONE_URL } from "../lib/whatsapp.js";

const link = "text-mute no-underline hover:text-ink";

export const nav = () => `
<nav aria-label="Navigation principale" class="sticky top-0 z-10 border-b border-line bg-[rgba(14,38,33,.92)] [backdrop-filter:blur(8px)]">
<div class="mx-auto flex h-[76px] max-w-[1240px] items-center gap-6 px-5 max720:gap-2.5">
<a class="flex items-center gap-2.5 whitespace-nowrap font-head text-[20px] tracking-[.08em] text-ink no-underline" href="#top" aria-label="Rifi Parfum, accueil">
<svg width="130" height="64" aria-hidden="true"><use href="#logo"/></svg>
</a>
<ul class="m-0 ms-auto flex list-none gap-[22px] p-0 max720:hidden">
<li><a class="${link}" href="#parfums">Nos parfums</a></li>
<li><a class="${link}" href="#offres">Offres</a></li>
<li><a class="${link}" href="#commander">Commander</a></li>
</ul>
<button id="lang" type="button" lang="ar" class="min-h-11 cursor-pointer rounded-[999px] border-[1.5px] border-line bg-transparent px-[14px] py-0 font-ui text-[15px] font-medium leading-[normal] text-gold2 hover:border-gold max720:ms-auto">العربية</button>
<a class="btn min-h-10 px-[18px] text-[15px] max720:px-[14px] max430:hidden" data-wa href="${PHONE_URL}">Commander</a>
</div>
</nav>
`;
