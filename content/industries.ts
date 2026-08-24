import { clients } from "./clients.generated";
import { leaseting, type LogoGround } from "./leaseting";

/**
 * The verticals we name, in menu order. The nav panel and the mobile drawer both
 * read this list and need no edit as it grows; the panel is laid out to hold ten
 * without a redesign.
 *
 * Two states, and `href` is the whole of it: an industry with a page is a link,
 * an industry without one is a row you can read and not click. There is
 * deliberately no `comingSoon` flag — two sources for one fact drift apart.
 */

/**
 * The names in content/clients.generated.ts, as a literal union — so a typo in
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
 * It is not a sequence — these do not happen in order, and nothing downstream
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
    pains: {
      eyebrow: string;
      title: string;
      accent: string;
      subtitle: string;
      items: Pain[];
    };
    build: {
      title: string;
      accent: string;
      subtitle: string;
      /** The second card: the work that is not a product. */
      custom: { title: string; description: string; cta: string };
    };
    /**
     * The assistant band. Every claim here has to be something the shipped
     * build does today — it is the one place on an industry page making a
     * capability claim rather than a positioning one, and the artifact beside
     * it is a real generated file, so a reader can check the two against each
     * other.
     */
    intelligence: {
      title: string;
      accent: string;
      subtitle: string;
      items: { title: string; description: string }[];
      artifact: { src: string; w: number; h: number; alt: string; caption: string };
      cta: string;
    };
    proof: { title: string; subtitle: string };
    cta: { title: string; subtitle: string };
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
    title: "Property, run from",
    accent: "one system",
    subtitle:
      "Units, tenants, leases, billing and collections for Philippine property teams. Built around your portfolio, not forced into a template.",

    // Symptoms, in the order a property manager would list them if you asked
    // what eats the week. No solution named here — that is the next band's job.
    //
    // Three, not four: "Parking on paper" went with the Parking module on
    // 2026-08-24. Naming a pain we have no answer for is worse than not raising
    // it — the reader agrees with us and then finds nothing for it.
    pains: {
      eyebrow: "Sound familiar?",
      title: "What a property team",
      accent: "loses the week to",
      subtitle:
        "None of this is a software problem until you see how much of the month it takes.",
      items: [
        {
          numeral: "I",
          title: "A spreadsheet per building",
          description:
            "Every property ends up with its own file, its own format, and its own one person who actually understands it.",
        },
        {
          numeral: "II",
          title: "Renewals found late",
          description:
            "A lease expiry surfaces when the tenant brings it up, not sixty days out while there is still room to negotiate.",
        },
        {
          numeral: "III",
          title: "Collections chased in chat",
          description:
            "Dues tracked across Viber threads. No ledger, no history, and no way to see who is behind at a glance.",
        },
      ],
    },

    build: {
      title: "What we build for",
      accent: "property teams",
      subtitle:
        "A system for the operation, and automation for the parts around it that never fit in one.",
      custom: {
        title: "Custom automation & integrations",
        description:
          "The work either side of the system: statements generated and sent on schedule, reminders that go out without anyone remembering, and your existing accounting or bank records wired in instead of retyped.",
        cta: "Tell us what you run",
      },
    },

    /**
     * Kit, stated as the difference between a record system and one that acts.
     * This band exists because "we will digitise your spreadsheets" is what
     * every competitor in this market says, and it is no longer what we are
     * selling — the assistant reads the records back, answers against them, and
     * returns a finished file.
     *
     * The heading line is fixed wording and is used on /solutions/leaseting too,
     * in the eyebrow slot rather than the heading. One line, two registers.
     */
    intelligence: {
      title: "From digital to",
      accent: "intelligent enterprise systems",
      subtitle:
        "Getting the records off the spreadsheet is the easy half, and everyone offers it. The half that gives you the week back is a system that reads those records on its own, answers in plain language, and hands you the finished document.",
      items: [
        {
          title: "It watches the portfolio",
          description:
            "Overdue rent, a lease sixty days from expiry, a unit that has been empty too long. Raised on a nightly sweep, before anyone thinks to go looking.",
        },
        {
          title: "It answers from your own records",
          description:
            "Ask who is behind this month and it reads your ledger, not a help article. It says what it counted, and tells you to check the figures before you act on them.",
        },
        {
          title: "It writes the document",
          description:
            "A notice on your letterhead, or a spreadsheet of every tenant carrying a balance. Asked for in one sentence, returned as a file that is ready to send.",
        },
      ],
      artifact: {
        src: "/assets/products/leaseting/doc-notice-pdf.png",
        w: 589,
        h: 834,
        alt: "A generated Notice of Unpaid Balance: letterhead, tenant, unit, due date and balance, a short request for payment, and a prepared-by and received-by signature block.",
        caption:
          "Not a chat reply. A notice of unpaid balance on your letterhead, with the signature block the tenant has to sign, produced from one sentence.",
      },
      cta: "See how Kit works",
    },

    proof: {
      title: "Property teams already with us",
      subtitle:
        "Real portfolios, real unit counts. We will walk you through what we built for them on the call.",
    },

    cta: {
      title: "See it against your portfolio",
      subtitle:
        "Book a free demo and bring one building. We will map your units, tenants, leases and collections to it while you watch. No obligation.",
    },
  },
};

/**
 * No page, no clients, no claim — the blurb is a symptom, not a track record.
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
 *  content so status and mark stay true to one source — `logoGround` included,
 *  because the mark was redrawn on transparency and the tile that renders it has
 *  to know that. */
export const industrySolution = {
  name: leaseting.name,
  logo: leaseting.logo,
  // Widened on purpose. Today this seam only ever resolves to Leaseting, whose
  // mark is transparent, so `as const` would narrow this to the literal
  // "light" and make the branch that renders Keep Inv's baked-dark mark a type
  // error the day a second vertical ships.
  logoGround: leaseting.logoGround as LogoGround,
  description: leaseting.description,
  href: `/solutions/${leaseting.slug}`,
} as const;
