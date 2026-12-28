/* SEO : contenu des sections écrit dans le HTML, balises, données structurées, robots et sitemap */
import { readFileSync } from "node:fs";
import { PACK } from "../src/data/packs.js";
import { commander } from "../src/sections/commander.js";
import { dock } from "../src/sections/dock.js";
import { footer } from "../src/sections/footer.js";
import { hero } from "../src/sections/hero.js";
import { nav } from "../src/sections/nav.js";
import { offres } from "../src/sections/offres.js";
import { parfums } from "../src/sections/parfums.js";

const NAME = "Rifi Parfum";
const TITLE = "Rifi Parfum | Parfums pour homme au Maroc dès 35 DH";
const DESCRIPTION = "Rifi Parfum : parfums pour homme au Maroc. Oud, ambre, aquatique, boisé, agrumes. 1 à 35 DH, 2 à 65 DH, 3 à 99 DH. Commande sur WhatsApp, livraison disponible.";

/* adresse publique : SITE_URL, sinon celle que Vercel fournit pendant le build */
const host = process.env.SITE_URL || process.env.VERCEL_PROJECT_PRODUCTION_URL;
const SITE = host ? host.replace(/^(?!https?:\/\/)/, "https://").replace(/\/*$/, "/") : "";

const meta = (key, name, content) => ({ tag: "meta", attrs: { [key]: name, content }, injectTo: "head" });

const jsonLd = () => ({
  "@context": "https://schema.org",
  "@type": "OnlineStore",
  name: NAME,
  description: DESCRIPTION,
  ...(SITE && { url: SITE, logo: SITE + "apple-touch-icon.png", image: SITE + "og.jpg" }),
  telephone: "+212677282526",
  sameAs: ["https://www.instagram.com/rifi.parfum/"],
  areaServed: { "@type": "Country", name: "Maroc" },
  makesOffer: PACK.map(o => ({
    "@type": "Offer",
    name: `${o.q} parfum${o.q > 1 ? "s" : ""} pour homme`,
    price: o.p,
    priceCurrency: "MAD"
  }))
});

export const seo = () => ({
  name: "rifi-seo",
  transformIndexHtml: {
    order: "post",
    handler(html) {
      const sprite = readFileSync(new URL("../src/components/logo-sprite.svg", import.meta.url), "utf8");
      const body = sprite + nav() + hero() + parfums() + offres() + commander() + footer() + dock();
      return {
        html: html
          .replace("<body>", () => "<body>\n" + body)
          .replace(/<title>.*<\/title>/, () => `<title>${TITLE}</title>`),
        tags: [
          meta("name", "description", DESCRIPTION),
          meta("name", "theme-color", "#0E2621"),
          meta("property", "og:type", "website"),
          meta("property", "og:site_name", NAME),
          meta("property", "og:title", TITLE),
          meta("property", "og:description", DESCRIPTION),
          meta("property", "og:locale", "fr_MA"),
          meta("name", "twitter:card", "summary_large_image"),
          ...(SITE ? [
            { tag: "link", attrs: { rel: "canonical", href: SITE }, injectTo: "head" },
            meta("property", "og:url", SITE),
            meta("property", "og:image", SITE + "og.jpg"),
            meta("property", "og:image:width", "1200"),
            meta("property", "og:image:height", "630"),
            meta("name", "twitter:image", SITE + "og.jpg")
          ] : []),
          { tag: "script", attrs: { type: "application/ld+json" }, children: JSON.stringify(jsonLd()), injectTo: "head" }
        ]
      };
    }
  },
  generateBundle() {
    const file = (fileName, source) => this.emitFile({ type: "asset", fileName, source });
    file("robots.txt", "User-agent: *\nAllow: /\n" + (SITE ? `\nSitemap: ${SITE}sitemap.xml\n` : ""));
    if (SITE) file("sitemap.xml", `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  <url><loc>${SITE}</loc></url>\n</urlset>\n`);
  }
});
