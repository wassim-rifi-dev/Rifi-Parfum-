import { PHONE_URL } from "../lib/whatsapp.js";

const canvas = "[&>canvas]:absolute [&>canvas]:inset-0 [&>canvas]:h-full [&>canvas]:w-full [&>canvas]:cursor-grab [&>canvas]:[touch-action:pan-y] [&>canvas:active]:cursor-grabbing";

const arrow = "h-11 w-11 cursor-pointer rounded-[50%] border-[1.5px] border-gold bg-transparent text-[20px] text-gold2";
const row = "grid grid-cols-[104px_minmax(0,1fr)] gap-3 border-b border-line px-0 py-3";

export const parfums = () => `
<section id="parfums" class="relative overflow-hidden bg-deep px-0 py-[88px] on3d:pb-14 ${canvas}">
<div class="mx-auto max-w-[1240px] px-5 on3d:pointer-events-none on3d:relative on3d:z-[2] on3d:[&_a]:pointer-events-auto on3d:[&_button]:pointer-events-auto">
<div class="mb-9 flex flex-wrap justify-between gap-4 [align-items:end]">
<div>
<h2 class="text-[length:clamp(32px,4.4vw,52px)]">Six types, un caractère chacun.</h2>
</div>
<div class="flex gap-2.5 [direction:ltr]"><button type="button" id="prev" class="${arrow}" aria-label="Parfums précédents">‹</button><button type="button" id="next" class="${arrow}" aria-label="Parfums suivants">›</button></div>
</div>
<div id="show" class="hidden on3d:grid on3d:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)] on3d:items-center on3d:gap-x-10 on3d:gap-y-7 on3d:max820:grid-cols-1 on3d:max820:gap-5">
<div id="ring" class="h-[clamp(460px,48vw,620px)] max820:h-[440px]"></div>
<div id="info" class="pointer-events-auto rounded-[18px] border border-line bg-[rgba(8,24,20,.95)] p-[30px] max820:px-5 max820:py-[22px]" aria-live="polite"><h3 id="iN" class="mb-3 text-[length:clamp(34px,4vw,48px)]"></h3><p id="iD" class="m-0 mb-[22px] text-[18px] text-mute"></p>
<dl class="m-0 mb-7 border-t border-line"><div class="${row}"><dt class="text-mute">Type</dt><dd id="iT" class="m-0"></dd></div><div class="${row}"><dt class="text-mute">Idéal pour</dt><dd id="iM" class="m-0"></dd></div><div class="${row}"><dt class="text-mute">Saison</dt><dd id="iS" class="m-0"></dd></div></dl>
<a class="btn" id="askWa" href="${PHONE_URL}">Commander ce parfum</a></div>
<div class="col-span-full flex flex-wrap justify-center gap-2.5 max820:order-[-1] max820:justify-start" id="types" role="group" aria-label="Choisir un type de parfum"></div>
</div>
<div class="grid snap-x snap-mandatory auto-cols-[minmax(230px,1fr)] grid-flow-col gap-[18px] overflow-x-auto pb-3 on3d:hidden" id="rail" tabindex="0" aria-label="Familles de parfums"></div>
<p class="mt-[18px] text-[14px] text-mute on3d:hidden">Les flacons sont des illustrations. Demandez-nous la liste complète des parfums disponibles en message.</p>
</div>
</section>
`;
