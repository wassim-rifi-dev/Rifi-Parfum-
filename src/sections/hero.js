import { PHONE_URL } from "../lib/whatsapp.js";

const canvas = "[&>canvas]:absolute [&>canvas]:inset-0 [&>canvas]:h-full [&>canvas]:w-full [&>canvas]:cursor-grab [&>canvas]:[touch-action:pan-y] [&>canvas:active]:cursor-grabbing";

const arch = "relative flex aspect-[380/560] w-[min(100%,380px)] items-end justify-center overflow-hidden rounded-[190px_190px_18px_18px] border-2 border-gold bg-[linear-gradient(#123129,var(--deep))] pb-[18px] before:pointer-events-none before:absolute before:inset-[12px_12px_auto] before:h-[calc(100%-24px)] before:rounded-[178px_178px_10px_10px] before:border before:border-[rgba(210,176,106,.35)] before:content-[''] max820:w-[min(64vw,300px)] on3d:border-transparent on3d:bg-none on3d:before:hidden";

export const hero = () => `
<header id="top" class="relative bg-[radial-gradient(60%_70%_at_72%_45%,#16382F_0%,transparent_70%)] px-0 pt-14 pb-[72px] on3d:overflow-hidden on3d:bg-deep on3d:bg-none ${canvas}">
<div class="mx-auto grid max-w-[1240px] grid-cols-2 items-center gap-12 px-5 max820:grid-cols-1 on3d:pointer-events-none on3d:relative on3d:z-[2] on3d:[&_a]:pointer-events-auto on3d:[&_button]:pointer-events-auto">
<div>
<h1 class="text-[length:clamp(40px,6vw,72px)] tracking-[-.01em]">Un parfum qui reste après votre passage.</h1>
<p class="m-0 mt-[18px] text-left font-ar text-[length:clamp(30px,4vw,44px)] leading-[1.3] text-gold ar:hidden" lang="ar" dir="rtl">أثرٌ يبقى بعد رحيلك</p>
<p class="m-0 mt-[18px] mb-[30px] max-w-[34ch] text-[18px] text-mute on3d:text-ink">Des parfums pour homme choisis pour leur tenue et leur sillage, au quotidien comme pour les grandes occasions. À partir de 35&nbsp;DH.</p>
<div class="flex flex-wrap gap-3">
<a class="btn" data-wa id="heroWa" href="${PHONE_URL}">Commander sur WhatsApp</a>
<a class="btn btn-ghost" href="#parfums">Voir les parfums</a>
</div>
</div>
<div class="flex flex-col items-center gap-[22px]">
<div class="${arch}" id="arch">
</div>
<div class="min-h-14 text-center on3d:rounded-[16px] on3d:bg-[rgba(8,24,20,.82)] on3d:px-[26px] on3d:pt-2.5 on3d:pb-3" aria-live="polite"><b id="famName" class="block font-head text-[24px] font-normal ar:font-ar ar:font-bold ar:leading-[1.3] ar:tracking-[0]"></b><span id="famNotes" class="text-[15px] text-mute on3d:text-ink"></span></div>
<div class="flex flex-wrap justify-center gap-2.5" id="chips" role="group" aria-label="Choisir une famille de parfum"></div>
</div>
</div>
</header>
`;
