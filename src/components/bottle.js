/* flacon dessiné en SVG (secours sans WebGL) */
import { tr } from "../lib/i18n.js";

let uid = 0;

export const bottle = (f, cls = "") => {
  const u = "b" + uid++;
  const cs = f.cap
    ? ["#1e1717", "#5b4a48", "#8d7773", "#3d3130", "#6a5755", "#171111"]
    : ["#5a5a5e", "#d9d9dc", "#fff", "#9d9da2", "#e9e9ec", "#4d4d52"];
  const st = cs.map((c, i) => `<stop offset="${i / 5}" stop-color="${c}"/>`).join("");

  let studs = "";
  for (let r = 0; r < 6; r++)
    for (let c = 0; c < 5; c++) {
      const x = 58 + c * 21 + (r % 2 ? 10 : 0);
      if (x > 148) continue;
      const y = 34 + r * 21;
      studs += `<circle cx="${x}" cy="${y}" r="6.5" fill="${f.cap ? "#0d0909" : "#2a2a2e"}" opacity=".85"/><circle cx="${x - 2}" cy="${y - 2}" r="2.2" fill="#fff" opacity=".7"/>`;
    }

  let fac = "";
  for (const [y0, y1, s, o] of [[186, 232, 20, .35], [470, 566, 22, .5]]) {
    let row = 0;
    for (let y = y0; y < y1; y += s / 2, row++)
      for (let x = 20 + (row % 2 ? s / 2 : 0); x < 180; x += s) {
        const h = s / 2;
        fac += `<path d="M${x} ${y - h}L${x + h} ${y}L${x} ${y + h}L${x - h} ${y}Z" fill="#fff" opacity="${(o * .35).toFixed(2)}" stroke="#fff" stroke-opacity="${o}"/>`;
      }
  }

  return `<svg class="bottle ${cls}" viewBox="0 0 200 580" role="img" aria-label="${tr(f.n)}"><defs><linearGradient id="c${u}">${st}</linearGradient><linearGradient id="l${u}"><stop class="k" offset="0" stop-color="${f.k}"/><stop class="l" offset=".3" stop-color="${f.l}"/><stop class="l" offset=".7" stop-color="${f.l}"/><stop class="k" offset="1" stop-color="${f.k}"/></linearGradient><linearGradient id="g${u}"><stop offset="0" stop-color="#fff" stop-opacity=".28"/><stop offset=".5" stop-color="#fff" stop-opacity=".06"/><stop offset="1" stop-color="#fff" stop-opacity=".24"/></linearGradient><clipPath id="p${u}"><rect x="20" y="172" width="160" height="388" rx="24"/></clipPath><radialGradient id="s${u}"><stop offset="0" stop-opacity=".6"/><stop offset="1" stop-opacity="0"/></radialGradient></defs><ellipse cx="100" cy="566" rx="96" ry="12" fill="url(#s${u})"/><g clip-path="url(#p${u})"><rect x="20" y="172" width="160" height="388" fill="url(#g${u})"/><rect x="20" y="172" width="160" height="290" fill="url(#l${u})"/>${fac}<rect x="34" y="180" width="9" height="370" fill="#fff" opacity=".35"/></g><rect x="20" y="172" width="160" height="388" rx="24" fill="none" stroke="#fff" stroke-opacity=".55" stroke-width="2"/><rect x="40" y="252" width="120" height="176" rx="3" fill="#E9E3D2"/><rect x="46" y="258" width="108" height="164" fill="none" stroke="#1a1a1a" opacity=".6"/><svg x="46" y="296" width="108" height="62" style="color:#17130a;--gold:#7a5c22"><use href="#logoFull"/></svg><rect x="66" y="158" width="68" height="16" rx="2" fill="#c9c9cc"/><rect x="38" y="8" width="124" height="152" rx="8" fill="url(#c${u})"/>${studs}</svg>`;
};
