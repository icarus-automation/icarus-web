import { clients } from "./clients.generated";
import { leaseting, type LogoGround } from "./leaseting";

/**
 * The verticals we name, in menu order. The nav panel and the mobile drawer both
 * read this list and need no edit as it grows; the panel is laid out to hold ten
 * without a redesign.
 *
 * Two states, and `href` is the whole of it: an industry with a page is a link,
 * an industry without one is a row you can read and not click. There is
 * deliberately no `comingSoon` flag; two sources for one fact drift apart.
 */

/**
 * The names in content/clients.generated.ts, as a literal union, so a typo in
 * an industry's `clients` is a build error rather than a logo that silently
 * fails to appear.
 *
 * That file is generated. To add a logo, drop it in scripts/logo-sources,
 * add the entry to scripts/logos.json, run `npm run logos`, then name it here.
 */
type ClientName = (typeof clients)[number]["name"];

/** Resolve in the order authored here, not the order the generator emitted. */
const byName = (names: readonly ClientName[]) =>
  names.flatMap((name) => clients.filter((client) => client.name === name));

/**
 * A thing the industry does by hand today. Written as the symptom the owner
 * would recognise, never as a feature we happen to sell.
 *
 * `numeral` indexes the list the way clauses are indexed on a working document.
 * It is not a sequence. These do not happen in order, and nothing downstream
 * may treat them as steps.
 */
type Pain = {
  numeral: string;
  title: string;
  description: string;
};

type IndustryCommon = {
  slug: string;
  /** Nav and panel label. The searchable category, not a sentence. */
  name: string;
  /**
   * The nav panel's one line, and the only thing carrying an industry we have
   * not built a page for. Written as the symptom that trade would recognise,
   * never as a claim about clients we have there. Keep under ~95 characters.
   */
  panelBlurb: string;
};

/** A vertical with a page behind it. */
export type LiveIndustry = IndustryCommon & {
  href: string;
  clients: ReturnType<typeof byName>;
  page: {
    /** Laurel kicker. The page's one gilt element. */
    kicker: string;
    /** One h1; `accent` is the tail phrase carrying the blueprint. */
    title: string;
    accent: string;
    subtitle: string;
    /**
     * `subtitle` is optional on every band below, and mostly absent. A band that
     * needs a sentence between its heading and its list is usually a band whose
     * heading is not doing its job. Fix the heading rather than adding the
     * sentence back.
     */
    pains: {
      eyebrow: string;
      title: string;
      accent: string;
      subtitle?: string;
      items: Pain[];
    };
    build: {
      title: string;
      accent: string;
      subtitle?: string;
      /**
       * The first card's copy. Deliberately NOT `leaseting.description`, which it
       * borrowed until 2026-08-26: that string is the scope line under the
       * Leaseting h1, and this card sits two bands under a hero that already made
       * the scope claim. Same product, two surfaces, two jobs; sharing the
       * sentence meant improving one page always damaged the other. The facts
       * (`name`, `logo`, `logoGround`) still come from the product; only the copy
       * is local.
       */
      product: { description: string };
      /** The second card: the work that is not a product. */
      custom: { title: string; description: string; cta: string };
    };
    /**
     * The assistant band. Every claim here has to be something the shipped
     * build does today. It is the one place on an industry page making a
     * capability claim rather than a positioning one, and the artifact beside
     * it is a real generated file, so a reader can check the two against each
     * other.
     */
    intelligence: {
      eyebrow: string;
      title: string;
      accent: string;
      subtitle?: string;
      items: { title: string; description: string }[];
      artifact: { src: string; w: number; h: number; alt: string; caption: string };
      cta: string;
    };
    proof: { title: string; subtitle?: string };
    /**
     * `reassurance` is the objection handling, and it belongs at the CTA rather
     * than in a band of its own: the three things that stop a property manager
     * booking are price shape, migration effort and how long it takes, and they
     * stop them at the moment they are deciding, not four screens earlier.
     * Every line has to be a fact from PRODUCT.md, never a softener.
     */
    cta: { title: string; subtitle: string; reassurance: readonly string[] };
  };
};

/**
 * Named in the menu, no page yet. The optional-`undefined` fields are what make
 * `isLive` narrow: a plain `href?: string` would leave `page` possibly-undefined
 * on the live branch too.
 */
export type PlannedIndustry = IndustryCommon & {
  href?: undefined;
  clients?: undefined;
  page?: undefined;
};

export type Industry = LiveIndustry | PlannedIndustry;

export const isLive = (industry: Industry): industry is LiveIndustry =>
  industry.href !== undefined;

export const realEstate: LiveIndustry = {
  slug: "real-estate",
  name: "Real Estate",
  href: "/industries/real-estate",
  panelBlurb:
    "Units, tenants, leases, billing and collections in one system instead of six spreadsheets.",
  clients: byName(["Richmond Square", "RCDC Property Management", "Topwin"]),

  page: {
    kicker: "Real Estate",
    // The h1 names the three nouns a property manager actually thinks in, then
    // resolves them. The sharpest fact we own (the month-end run takes a week
    // by hand) used to sit in a card three bands down, where a skimmer never
    // reached it. It is the subtitle now, and it is the only number-shaped claim
    // above the fold on purpose.
    title: "Every unit, tenant and payment",
    accent: "in one system",
    subtitle:
      "Built for Philippine property teams. Month-end billing runs in one pass instead of a week.",

    // Symptoms, in the order a property manager would list them if you asked
    // what eats the week. No solution named here; that is the next band's job.
    //
    // Three, not four: "Parking on paper" went with the Parking module on
    // 2026-08-24. Naming a pain we have no answer for is worse than not raising
    // it. The reader agrees with us and then finds nothing for it.
    //
    // One line each, and no band subtitle. This band's job is recognition, not
    // persuasion: the title is what the reader nods at, and a second and third
    // sentence of elaboration is read by nobody who already agreed at the title.
    pains: {
      eyebrow: "Sound familiar?",
      title: "Three things that eat",
      accent: "the property week",
      items: [
        {
          numeral: "I",
          title: "A spreadsheet per building",
          description:
            "One file per property, one format each, and one person who understands it.",
        },
        {
          numeral: "II",
          title: "Renewals found late",
          description:
            "You hear a lease is up from the tenant, not sixty days out.",
        },
        {
          numeral: "III",
          title: "Collections chased in chat",
          description:
            "Dues in Viber threads. No ledger, no way to see who’s behind.",
        },
      ],
    },

    build: {
      title: "What we build for",
      accent: "property teams",
      // No subtitle: it said "a system, and automation around it", which is the
      // two cards directly beneath it read aloud.
      product: {
        description:
          "Our own property system. Units, leases and the month-end billing run, fitted to your portfolio.",
      },
      custom: {
        title: "Custom automation & integrations",
        description:
          "Statements sent on schedule. Reminders that fire on their own. Your accounting records wired in, not retyped.",
        cta: "Tell us what you run",
      },
    },

    /**
     * Kit, stated as the difference between a record system and one that acts.
     * This band exists because "we will digitise your spreadsheets" is what
     * every competitor in this market says, and it is no longer what we are
     * selling. The assistant reads the records back, answers against them, and
     * returns a finished file.
     *
     * "From digital to intelligent enterprise systems" is the positioning line
     * and it now runs as the EYEBROW here, matching /solutions/leaseting rather
     * than contrasting with it. It was the h2 until 2026-08-26, and as an h2 it
     * was the one piece of vendor language on a page written in a property
     * manager's own words, the thing a skimmer's eye lands on hardest, spent on
     * a phrase that describes us. The h2 is the concrete promise instead, and the
     * artifact beside it is the literal answer to the sentence.
     *
     * Kit is NAMED here, in the subtitle and in every item title. It was "It"
     * throughout until 2026-08-26, while the link at the foot of the band read
     * "See how Kit works". A reader met the name for the first time in the one
     * place it was supposed to be a reason to click.
     */
    intelligence: {
      eyebrow: "From digital to intelligent enterprise systems",
      title: "Ask who’s behind.",
      accent: "Get the notice back.",
      // Introduces Kit and nothing else. The eyebrow above it carries the
      // positioning, the three items prove it, and the artifact is the evidence.
      // A subtitle that argued as well would be the band said four times.
      subtitle: "Kit is the assistant built into Leaseting. It does the remembering.",
      items: [
        {
          title: "Kit watches the portfolio",
          description:
            "Overdue rent, a lease sixty days out, a unit sitting empty. Raised nightly, before anyone goes looking.",
        },
        {
          title: "Kit answers from your records",
          description:
            "Ask who’s behind this month and it reads your ledger, not a help article.",
        },
        {
          title: "Kit writes the document",
          description:
            "One sentence in, a finished file out. On your letterhead, ready to send.",
        },
      ],
      artifact: {
        src: "/assets/products/leaseting/doc-notice-pdf.png",
        w: 589,
        h: 834,
        alt: "A generated Notice of Unpaid Balance: letterhead, tenant, unit, due date and balance, a short request for payment, and a prepared-by and received-by signature block.",
        caption:
          "Not a chat reply. A real notice, signature block and all, from one sentence.",
      },
      cta: "See how Kit works",
    },

    proof: {
      title: "Property teams we build for",
      subtitle: "We’ll walk you through each one on the call.",
    },

    // "Bring us one building" is the ask, not "book a demo": a single building is
    // a commitment a property manager can say yes to without checking with
    // anyone, and it is what actually happens on the call.
    cta: {
      title: "Bring us one building",
      subtitle:
        "We’ll map its units, tenants, leases and collections while you watch. Free, no obligation.",
      // Facts, each traceable: pricing shape is PRODUCT.md's "never priced by the
      // head" and solutions.ts's "Quoted after the demo"; migration and training
      // are in the FAQ and in the delivery shape; "weeks" is the FAQ's own figure
      // for a custom system. Do not add a fourth that is merely encouraging.
      reassurance: [
        "Quoted after the demo, never per unit",
        "We migrate your records and train your staff",
        "Live in weeks, not quarters",
      ],
    },
  },
};

/**
 * No page, no clients, no claim. The blurb is a symptom, not a track record.
 * Give it a `href` and a `page` the day one exists and the menu picks it up.
 */
export const grocery: PlannedIndustry = {
  slug: "grocery",
  name: "Grocery Stores & Supermarkets",
  panelBlurb:
    "Fast-moving stock, deliveries logged on paper, and a shelf count that's out of date by closing.",
};

export const industries: readonly Industry[] = [realEstate, grocery];

/** The product a given industry leads with. Read from the solution's own
 *  content so status and mark stay true to one source, `logoGround` included,
 *  because the mark was redrawn on transparency and the tile that renders it has
 *  to know that. */
export const industrySolution = {
  name: leaseting.name,
  logo: leaseting.logo,
  // NOTE: no `description` here any more. The industry page's product card
  // writes its own. See the comment on `page.build.product` for why.
  // Widened on purpose. Today this seam only ever resolves to Leaseting, whose
  // mark is transparent, so `as const` would narrow this to the literal
  // "light" and make the branch that renders Keep Inv's baked-dark mark a type
  // error the day a second vertical ships.
  logoGround: leaseting.logoGround as LogoGround,
  href: `/solutions/${leaseting.slug}`,
} as const;
