/* écran de chargement : masqué quand la 3D est dessinée (ou le secours SVG) */
const MIN_MS = 700;   // évite un simple clignotement quand tout est en cache
const MAX_MS = 8000;  // connexion lente : on montre la page sans attendre la 3D

export const hideLoader = () => {
  const el = document.getElementById("loader");
  if (!el) return;
  setTimeout(() => {
    // deux images : le temps que la page soit réellement peinte
    requestAnimationFrame(() => requestAnimationFrame(() => {
      el.classList.add("opacity-0", "invisible");
      setTimeout(() => el.remove(), 700);
    }));
  }, Math.max(0, MIN_MS - performance.now()));
};

export const initLoader = () => setTimeout(hideLoader, MAX_MS);
