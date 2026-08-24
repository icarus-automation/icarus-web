import {
  Wallet,
  Building2,
  Users,
  FileSignature,
  Sparkles,
  type LucideIcon,
} from "lucide-react";

/**
 * Which ground a product mark needs, and a fact about the artwork rather than a
 * style choice. "dark" means the raster carries its own baked background and has
 * to cover an ink tile; "light" means it is transparent and has to be padded
 * onto a light one.
 */
export type LogoGround = "dark" | "light";

/**
 * Leaseting (formerly Lease Linq, renamed 2026-08-10) is a real-estate
 * operations system. Every deployment is scoped to the client, so there is
 * intentionally NO public pricing and NO live/demo URL — the only CTA is to book
 * a demo. Pricing is not settled; do not publish a figure, a tier, or a
 * "starting at" here even as a placeholder.
 *
 * **There is no `status` here, and that is the decision.** A maturity chip is a
 * question nobody asked: "In development" invites a reader to discount what they
 * are looking at, and "Live" would be a claim we cannot back with a public way
 * to buy it. Saying nothing lets the screenshots and the assistant answer for
 * themselves, which they do better than a badge. `SolutionDetailHero`,
 * `solutions-index.tsx` and `what-we-build.tsx` all render the chip only when a
 * status exists — do not add one back here to "fill" that row.
 *
 * `leaseting.com` is the future domain. It does not resolve yet: never link it.
 *
 * The mark was redrawn 2026-08-23. It is now a blue key-and-tower device on a
 * TRANSPARENT ground — the old Lease Linq monogram with its baked dark
 * background is gone. That inverts how it has to be placed: `logoGround`
 * carries the fact, and every surface that renders a product mark reads it.
 * Placing this one on `bg-ink` with `object-cover` (which is still correct for
 * Keep Inv) crops navy artwork onto a navy ground.
 */
export const leaseting = {
  name: "Leaseting",
  slug: "leaseting",
  logo: "/assets/products/leaseting-mark.png",
  /** Transparent art: pad it onto a light tile, never cover a dark one. */
  logoGround: "light",
  oneLiner:
    "Units, tenants, leases, billing and collections, run from one system.",
  description:
    "A single system for real-estate operations, including the month-end billing run that currently eats a week: meter readings, statements and payments in one pass instead of six spreadsheets.",
} as const;

type Module = {
  icon: LucideIcon;
  title: string;
  description: string;
};

/**
 * Ordered by what actually wins the meeting, not by data model. Billing leads
 * because the monthly run is the thing a property admin loses days to, and it is
 * where the product is furthest ahead of a spreadsheet.
 *
 * Parking was removed on 2026-08-24: it is a separate system, not something
 * Leaseting offers, and a module grid is a list of what a buyer actually gets.
 * Five entries, not six — do not pad it back to a full row with something we do
 * not ship. (The app's own sidebar files Parking under Connected apps, which is
 * exactly the distinction being made here.)
 *
 * Descriptions name Philippine practice on purpose — SOA, association dues,
 * advance and deposit in months. That vocabulary is the product being right
 * about this market, and it is the fastest signal to a reader that we have built
 * this before.
 */
export const leasetingModules: Module[] = [
  {
    icon: Wallet,
    title: "Billing & collections",
    description:
      "Rent, utilities and association dues. Statements out, payments in, balances current.",
  },
  {
    icon: Building2,
    title: "Properties & units",
    description:
      "Your actual floor plan, every unit shaded by status. Occupied, vacant and overdue read at a glance.",
  },
  {
    icon: Users,
    title: "Tenants & move-ins",
    description:
      "Move-in as a guided walk: requirements, terms, contract, first payment, turnover.",
  },
  {
    icon: FileSignature,
    title: "Leases",
    description:
      "Terms, due dates and renewals tracked from the dates themselves, not a reminder someone set.",
  },
  {
    icon: Sparkles,
    title: "Kit, your assistant",
    description:
      "Raises what needs a decision, answers questions against your own records, and builds the file you ask for.",
  },
];

/**
 * The hero's right-hand column: Kit, introduced at first contact rather than
 * four bands down. Built in HTML, not captured — a screenshot at this size would
 * be the one blurred thing in the first viewport, and this panel has to be the
 * sharpest.
 *
 * It is labelled "Example" for the same reason the app's own login screen labels
 * it: the page's next heading is "Real screens, not a mockup", and an unlabelled
 * reconstruction sitting above that line would make it false.
 *
 * `pointed` is the one row Kit is pointing at, and it is the only place colour
 * appears in the panel. Cerulean marks what is being pointed at (DESIGN.md,
 * Colour is state) — which is why there is no red here even though the app
 * itself uses one. The palette has no danger hue and this is not the page to
 * invent one.
 *
 * Figures are Geist Mono. The display face has no `₱` (The Peso Rule).
 */
export const leasetingKitPreview = {
  /**
   * The neutral-expression Kit, not the smiling one the ink band uses. This is
   * the introduction, where Kit is stating what it does; the band further down
   * is the argument. Same character, two takes — the app's own login screen uses
   * this one in the same role.
   */
  art: {
    src: "/assets/products/leaseting/kit-full-neutral.png",
    w: 1536,
    h: 2048,
    alt: "Kit, a key-shaped character wearing a tie.",
  },
  name: "Kit",
  line: "I check rent, renewals and vacancies on a schedule. Anything that needs a decision is waiting on your dashboard when you land.",
  label: "Example",
  rows: [
    {
      title: "Rent overdue",
      amount: "₱8,500",
      detail: "Unit 2B · Mabini Court · 18 days late",
      state: "Needs attention now",
      pointed: true,
    },
    {
      title: "Lease expiring",
      detail: "Unit 106 · Brickstone · 24 days left",
      state: "Coming up",
      pointed: false,
    },
    {
      title: "Unit vacant",
      detail: "Unit 2C · Mabini Court · 31 days empty",
      state: "Heads up",
      pointed: false,
    },
  ],
} as const;

/**
 * The screenshot tour, shown one at a time in a carousel. Captures of the working
 * build, whole and untouched.
 *
 * Each still runs the FULL width of the container, and that is non-negotiable.
 * The band used to put two side by side at ~532 CSS px, which squeezed a 1920px
 * window down 3.6x and left the app's 14px UI text at roughly 4px — the reason
 * the page read as low-quality was never the captures, it was the box they were
 * poured into. The carousel exists to keep that width while spending one screen
 * of scroll instead of four. Do not shrink a slide to make room for a peek of
 * its neighbours: the peek is what the reference design bought with narrow phone
 * art, and here it would cost the legibility the whole band is for.
 *
 * `tab` is the rail label and has to stay short — two or three words, because
 * four of them share the container. `title` is the selling line and does the
 * persuading; they are deliberately not the same string.
 *
 * These are 1x captures, so on a retina display they are being upscaled into a
 * 1088 CSS box. Reviewed and accepted: a 2x recapture buys less than it costs.
 * If one ever lands, drop it in at the same path and update `w`/`h`.
 *
 * TODO: a fifth chapter for the month-end billing run, once that screen is
 * rebuilt and captured. The claim itself already stands in the hero and in the
 * Billing & collections module and is fine to keep making — this is only about
 * the screenshot. Do not add a chapter with a stand-in image.
 *
 * `screen-portfolio-report.png` is deliberately NOT in this list. It is the one
 * capture still showing the old Lease Linq wordmark in its sidebar, and a page
 * arguing "real screens" cannot carry a screen with the wrong product name on
 * it. It is kept in the repo, unreferenced, in case that screen is ever retaken.
 *
 * `w` and `h` are the real pixel dimensions. Next needs them to reserve the box,
 * and getting them wrong is a layout shift on the widest image on the page.
 */
export const leasetingShots = {
  heading: {
    title: "Real screens,",
    accent: "not a mockup",
    subtitle:
      "This is the working build, captured as it runs, with sample data in it. Nothing here is a rendering of a product that does not exist yet.",
  },
  chapters: [
    {
      numeral: "I",
      tab: "Morning view",
      title: "You land, and it has already checked",
      note: "Kit went through the whole portfolio overnight. What needs a decision is waiting at the top, and the totals that say whether the month is on track sit right under it.",
      src: "/assets/products/leaseting/screen-dashboard.png",
      w: 1917,
      h: 953,
      alt: "The Leaseting dashboard: Kit flagging overdue rent, with portfolio, occupancy, unpaid and overdue totals beneath it.",
    },
    {
      numeral: "II",
      tab: "Floor plan",
      title: "See the building, not a spreadsheet row",
      note: "Every unit shaded by status on the actual plan. Who is settled, who is overdue and what is sitting empty read in one look — then click a unit and its lease, tenant and unpaid bills open beside it.",
      src: "/assets/products/leaseting/screen-floor-plan.png",
      w: 1918,
      h: 955,
      alt: "A building floor plan in Leaseting with units shaded by status, and a unit panel open showing its lease, tenant and outstanding bills.",
    },
    {
      numeral: "III",
      tab: "Tenant ledger",
      title: "Every peso, dated, and never argued about again",
      note: "One tenant, their whole billing history, and exactly what is still owed. The ledger that replaces the Viber thread — nothing to reconstruct from memory when a payment gets disputed.",
      src: "/assets/products/leaseting/screen-tenant-profile.png",
      w: 1918,
      h: 955,
      alt: "A tenant profile in Leaseting showing outstanding balance, unpaid bill count, next due date and a dated billing history of rent and utilities.",
    },
    {
      numeral: "IV",
      tab: "Move-in",
      title: "A move-in that already knows the rules here",
      note: "Eight steps from requirements to turnover, with advance and deposit counted in months of the rent you already set — the way it is actually done here, not a foreign template with a months field bolted on.",
      src: "/assets/products/leaseting/screen-tenant-onboarding.png",
      w: 1916,
      h: 952,
      alt: "Tenant onboarding in Leaseting, step 5 of 8: advance rent and security deposit entered in months, with the total due at move-in calculated beneath.",
    },
  ],
} as const;

/**
 * The Kit band. Expanded 2026-08-24 with two more shipped capabilities: a
 * delinquency and churn risk score on the tenant profile, and a natural-language
 * filter bar in search. Those two are what move the argument from "it reads your
 * records" to "it tells you what happens next", which is the whole point of the
 * eyebrow, so the heading now leads with the risk score rather than with reading.
 *
 * NOTE: neither new capability has a screenshot yet. The claims are fine — they
 * are shipped — but this band's credibility comes from showing things, so a
 * capture of the risk score in the tenant profile and one of the filter bar
 * mid-query are the two assets worth the most here. Slot them in as a captioned
 * pair under `abilities` when they arrive.
 *
 * Originally rewritten 2026-08-23 after the assistant shipped two things it
 * could not do before.
 *
 * The previous copy said in as many words that Kit "cannot yet answer questions
 * against your records". That is now false: the Ask Kit screen says the opposite
 * in its own header, and `/document` returns real XLSX and PDF files. Confirmed
 * with the product owner before this was written — do not soften it back on the
 * assumption that the old comment was still true.
 *
 * What is still off-limits: anything about the month-end billing run as a
 * screen (being rebuilt, no capture), and any claim that the ID-reading step is
 * available today. `next` carries a "Coming next" marker and must keep one —
 * without it the sentence reads as a shipped feature, which it is not.
 *
 * `caution` is the app's own hedge, quoted rather than paraphrased. It belongs
 * on the page for the same reason it belongs in the product: an assistant that
 * tells you to check its figures is more credible than one that does not, and
 * the reader is a property owner who has been burned by a spreadsheet before.
 */
export const leasetingKit = {
  eyebrow: "From digital to intelligent enterprise systems",
  title: "A filing cabinet cannot tell you",
  accent: "who is about to fall behind.",
  body: "Most property software stores what someone remembered to type in and hands it back when asked. Kit works the other way round. It reads the portfolio on its own, answers in the language you would use out loud, scores which tenants are drifting toward a problem, and writes the document you were going to lose an afternoon to.",
  caution:
    "Kit reads your own records to answer — check figures before you act on them.",
  abilities: [
    {
      title: "It notices first",
      description:
        "Overdue rent, a lease expiring in sixty days, a unit that has been empty too long. Raised one at a time, in plain language, on a nightly sweep — so nothing waits for someone to think of checking.",
    },
    {
      title: "It answers in plain language",
      description:
        "Ask who is behind this month and it reads your records, not a help article. The same goes for finding things: type what you want into the filter bar instead of stacking six dropdowns, and it works out what you meant.",
    },
    {
      title: "It tells you who is about to become a problem",
      description:
        "Every tenant profile carries a delinquency and churn risk score, read off their own payment history and behaviour. You find out who needs a call while there is still a month left to fix it, not after the demand letter.",
    },
    {
      title: "It builds the file",
      description:
        "Type /document and a real file comes back: a spreadsheet of every tenant carrying a balance, or a notice addressed to one of them, on your letterhead, ready to send. Kit hands it over and keeps no copy.",
    },
  ],
  next: {
    status: "Coming next",
    text: "Point Kit at a photo of a tenant's ID and the record fills itself in — names, numbers, and the details nobody enjoys retyping at a turnover.",
  },
  art: {
    src: "/assets/products/leaseting/kit-full.png",
    w: 1536,
    h: 2048,
    alt: "Kit, a key-shaped character wearing a tie.",
  },
  shot: {
    src: "/assets/products/leaseting/screen-ask-kit.png",
    w: 1919,
    h: 957,
    alt: "The Ask Kit screen: a request for a list of unpaid tenants returns a downloadable spreadsheet, and a follow-up request returns a PDF notice addressed to one tenant.",
    caption:
      "Two requests, two files. The spreadsheet can be rebuilt with a different column; the notice can be refined before it goes out.",
  },
  /**
   * Screenshots of what `/document` actually returns. Shown at document
   * proportions rather than blown up to be read — the claim they carry is that a
   * finished, letterheaded file exists at the end of a sentence, and the caption
   * says what is in it.
   *
   * `crop` means "this plate has trailing whitespace, clip it". The notice is a
   * full A4 page whose printed content stops just past halfway; the spreadsheet
   * runs to its own last row — the prepared-by line — and must never set it.
   */
  artifacts: [
    {
      kind: "PDF",
      src: "/assets/products/leaseting/doc-notice-pdf.png",
      w: 589,
      h: 834,
      crop: true,
      alt: "A generated Notice of Unpaid Balance: letterhead, tenant, unit, due date and balance, a short request for payment, and a prepared-by and received-by signature block.",
      caption:
        "A notice of unpaid balance, on your letterhead, with the signature block a tenant actually has to sign.",
    },
    {
      kind: "XLSX",
      src: "/assets/products/leaseting/doc-unpaid-list-xlsx.png",
      w: 1351,
      h: 459,
      crop: false,
      alt: "A generated spreadsheet of tenants with outstanding balances: unit, contact number, balance, property, lease dates, rent and email, with a total row.",
      caption:
        "Every tenant carrying a balance, with contact numbers and a total — filterable, and footed with where the figures came from.",
    },
  ],
} as const;

/**
 * Short positioning points. Leaseting is fitted per client, not sold as a fixed
 * package. Kept deliberately sparse (minimal-text principle). The first one does
 * the most work: a property manager reading "advance and deposit in months" knows
 * immediately this was not built for somewhere else and localised after.
 */
export const leasetingPoints = [
  "Advance and deposit in months, SOA and GCash, the way it is actually done here",
  "Shaped to your portfolio, not a template you have to bend around",
  "We migrate your spreadsheets and train your staff on the result",
] as const;
