import { COMPANY, CONTACT_EMAIL, FACEBOOK_URL, SITE_URL, TIKTOK_URL, WHATSAPP_NUMBER } from "./constants";

export interface PageMeta {
  title: string;
  description: string;
}

export const pages: Record<string, PageMeta> = {
  "/": {
    title: "ECOclean Cymru | Cleaning in Pembrokeshire",
    description:
      "Cleaning for businesses, building sites, holiday lets and homes across Pembrokeshire. Fully insured, DBS checked, same cleaner every time.",
  },
  "/services/business": {
    title: "Business and Site Cleaning | ECOclean Cymru",
    description:
      "Office, shop and pub cleaning, plus welfare units, builder cleans and handover cleans across Pembrokeshire.",
  },
  "/services/homes": {
    title: "Home and Holiday Let Cleaning | ECOclean Cymru",
    description:
      "Holiday let turnovers, end of tenancy, deep and oven cleans, and regular home cleans across Pembrokeshire.",
  },
  "/quote": {
    title: "Get a Quote | ECOclean Cymru",
    description:
      "Send your details and Leanne will get in touch with a quote. Covering Haverfordwest, Milford Haven, Pembroke, Tenby, Narberth and nearby.",
  },
  "/privacy": {
    title: "Privacy Notice | ECOclean Cymru",
    description: `How ${COMPANY.tradingName} (${COMPANY.legalName}) handles the details you send.`,
  },
};

export const notFoundMeta: PageMeta = {
  title: "Page Not Found | ECOclean Cymru",
  description: pages["/"].description,
};

export const OG_IMAGE = `${SITE_URL}/og-image.jpg`;

export function canonicalUrl(path: string) {
  return path === "/" ? `${SITE_URL}/` : `${SITE_URL}${path}`;
}

const escape = (value: string) =>
  value.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

export function renderHead(path: string) {
  const meta = pages[path];
  const url = canonicalUrl(path);
  const title = escape(meta.title);
  const description = escape(meta.description);
  return [
    `<title>${title}</title>`,
    `<meta name="description" content="${description}" />`,
    `<link rel="canonical" href="${url}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:site_name" content="${COMPANY.tradingName}" />`,
    `<meta property="og:title" content="${title}" />`,
    `<meta property="og:description" content="${description}" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:image" content="${OG_IMAGE}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${title}" />`,
    `<meta name="twitter:description" content="${description}" />`,
    `<meta name="twitter:image" content="${OG_IMAGE}" />`,
  ].join("\n    ");
}

export const localBusinessJsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: COMPANY.tradingName,
  legalName: COMPANY.legalName,
  url: `${SITE_URL}/`,
  image: OG_IMAGE,
  telephone: `+${WHATSAPP_NUMBER}`,
  email: CONTACT_EMAIL,
  address: { "@type": "PostalAddress", addressRegion: "Pembrokeshire", addressCountry: "GB" },
  areaServed: { "@type": "AdministrativeArea", name: "Pembrokeshire" },
  sameAs: [FACEBOOK_URL, TIKTOK_URL],
};
