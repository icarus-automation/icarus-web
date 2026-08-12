import { faqs, services, site } from "@/content/site";

/**
 * schema.org graph for the site.
 *
 * Two audiences read this and neither is a human: Google, which turns it into
 * rich results and knowledge-panel facts, and the AI answer engines, which lean
 * on it heavily because it states plainly what the prose only implies.
 *
 * Nodes are given stable @ids and cross-referenced rather than repeated, so the
 * organisation is described once and pointed at from everywhere else.
 */

const id = (fragment: string) => `${site.url}/#${fragment}`;
const abs = (path: string) => `${site.url}${path}`;

export const ORG_ID = id("organization");
export const WEBSITE_ID = id("website");

/**
 * ProfessionalService rather than a bare Organization: it is a LocalBusiness
 * subtype, which is what makes the address, phone and service area eligible for
 * local results.
 */
const organization = {
  "@type": "ProfessionalService",
  "@id": ORG_ID,
  name: site.name,
  alternateName: "Icarus Automation",
  url: site.url,
  description: site.description,
  email: site.email,
  telephone: site.phone,
  // The generated home social card, at its unhashed and therefore stable path.
  image: abs("/opengraph-image"),
  logo: {
    "@type": "ImageObject",
    "@id": id("logo"),
    // app/icon.png, not the 3.3 MB source portrait. Google wants a square
    // raster of at least 112px for the logo; 512 is plenty.
    url: abs("/icon.png"),
    width: 512,
    height: 512,
    caption: site.name,
  },
  address: {
    "@type": "PostalAddress",
    addressLocality: site.city,
    addressRegion: site.region,
    addressCountry: site.country,
  },
  areaServed: {
    "@type": "Country",
    name: "Philippines",
  },
  // Signals the bracket without publishing a rate card.
  priceRange: "₱₱",
  currenciesAccepted: "PHP",
  sameAs: [site.facebook],
  knowsAbout: services.map((s) => s.title),
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Automation, systems and IoT services",
    itemListElement: services.map((s) => ({
      "@type": "Offer",
      itemOffered: {
        "@type": "Service",
        name: s.title,
        description: s.description,
      },
    })),
  },
} as const;

const website = {
  "@type": "WebSite",
  "@id": WEBSITE_ID,
  url: site.url,
  name: site.name,
  description: site.description,
  publisher: { "@id": ORG_ID },
  inLanguage: "en-PH",
} as const;

/** Emitted once, from the root layout, for every page on the site. */
export const siteGraph = {
  "@context": "https://schema.org",
  "@graph": [organization, website],
};

/**
 * Breadcrumbs. Google renders these in place of the raw URL in results, which
 * reads better and is worth the handful of bytes.
 */
export function breadcrumbs(trail: readonly { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [{ name: "Home", path: "" }, ...trail].map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: abs(item.path),
    })),
  };
}

/**
 * A FAQPage node for any list of questions rendered on a page. `fragment` keeps
 * the @id unique, since the site FAQ and the Keep Inv FAQ are different nodes on
 * different URLs.
 *
 * Every question passed in must be visible on the page that emits it. Structured
 * data is a claim about the page, not a second place to put content.
 */
export function faqPage(
  items: readonly { question: string; answer: string }[],
  fragment = "faq",
) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": id(fragment),
    mainEntity: items.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer },
    })),
  };
}

export const faqPageSchema = faqPage(faqs);

/**
 * Keep Inv is a product with real prices, so it gets SoftwareApplication with an
 * Offer per package.
 *
 * **These figures are duplicated from `components/keepinv/pricing.tsx`** and
 * that duplication is deliberate: Keep Inv's copy is written inline in its own
 * components rather than in a shared content module, so this is the one place
 * the prices are stated twice. Google prints what it finds here in a search
 * result, so the two must never disagree.
 *
 * `provisional` is gone with the ₱4,999 placeholder it existed to suppress. If
 * a package ever carries a stated placeholder again, leave it out of this list
 * rather than publishing a guess.
 */
const KEEPINV_DESCRIPTION =
  "Keep Inv is a modern, user-friendly inventory management system with an integrated POS. RFID-powered auditing scans thousands of assets in seconds and instantly flags anything missing. Fast, efficient, and built to stop staff theft.";

const keepinvOffers = [
  {
    name: "Software License",
    description:
      "The whole system, on the computer, tablet, or phone your shop already runs. Inventory and asset tracking, POS with receipt printing, barcode and label printing, and RFID support with the reader sold separately.",
    price: "1499",
  },
  {
    name: "Counter Bundle",
    description:
      "The Keep Inv software license, a thermal receipt printer, a barcode reader, and starter rolls of thermal paper, installed and configured. A barcode setup; RFID is not included.",
    price: "4499",
  },
  {
    name: "Counter & Stockroom",
    description:
      "The Keep Inv software license, a thermal receipt printer, a barcode reader, a label printer for stock and shelf labels, and rolls for both, installed and configured. A barcode setup; RFID is not included.",
    price: "7999",
  },
  {
    name: "RFID Sweep",
    description:
      "The Keep Inv software license, a handheld RFID reader, 1,000 RFID tags, and a thermal receipt printer, installed and configured. Audits a whole room in seconds. No label printer: the tags replace shelf labels.",
    price: "34999",
  },
] as const;

export const keepinvSchema = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  "@id": id("keepinv"),
  name: "Keep Inv",
  description: KEEPINV_DESCRIPTION,
  applicationCategory: "BusinessApplication",
  applicationSubCategory: "Inventory Management, Point of Sale",
  operatingSystem: "Web browser, Windows, Android",
  url: abs("/solutions/keepinv"),
  image: abs("/assets/products/keep-inv-mark.png"),
  publisher: { "@id": ORG_ID },
  offers: keepinvOffers.map((offer) => ({
    "@type": "Offer",
    name: offer.name,
    description: offer.description,
    price: offer.price,
    priceCurrency: "PHP",
    // A perpetual license, not a subscription. The whole pitch.
    category: "One-time license",
    availability: "https://schema.org/InStock",
    seller: { "@id": ORG_ID },
  })),
};
