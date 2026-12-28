const step = "border-t-2 border-gold pt-5 [counter-increment:s] before:mb-3 before:block before:font-head before:text-[56px] before:leading-none before:text-gold before:content-[counter(s)]";

const title = "mb-2 text-[24px]";
const text = "m-0 text-mute";

export const commander = () => `
<section id="commander" class="bg-deep px-0 py-[88px]">
<div class="mx-auto max-w-[1240px] px-5">
<div class="mb-9 flex flex-wrap justify-between gap-4 [align-items:end]"><h2 class="text-[length:clamp(32px,4.4vw,52px)]">Commander en trois étapes.</h2></div>
<ol class="m-0 grid list-none grid-cols-3 gap-5 p-0 [counter-reset:s] max720:grid-cols-1">
<li class="${step}"><h3 class="${title}">Choisissez vos parfums</h3><p class="${text}">Un, deux ou trois flacons, selon votre style et l'offre qui vous convient.</p></li>
<li class="${step}"><h3 class="${title}">Envoyez-nous un message</h3><p class="${text}">Écrivez au 06 77 28 25 26 sur WhatsApp avec les parfums choisis et votre ville.</p></li>
<li class="${step}"><h3 class="${title}">Recevez votre commande</h3><p class="${text}">La livraison est disponible. Nous vous confirmons les détails en message.</p></li>
</ol>
</div>
</section>
`;
