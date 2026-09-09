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
 * intentionally NO public pricing and NO live/demo URL. The only CTA is to book
 * a demo. Pricing is not settled; do not publish a figure, a tier, or a
 * "starting at" here even as a placeholder.
 *
 * **There is no `status` here, and that is the decision.** A maturity chip is a
 * question nobody asked: "In development" invites a reader to discount what they
 * are looking at, and "Live" would be a claim we cannot back with a public way
 * to buy it. Saying nothing lets the screenshots and the assistant answer for
 * themselves, which they do better than a badge. `SolutionDetailHero`,
 * `solutions-index.tsx` and `what-we-build.tsx` all render the chip only when a
 * status exists, so do not add one back here to "fill" that row.
 *
 * `leaseting.com` is the future domain. It does not resolve yet: never link it.
 *
 * The mark was redrawn 2026-08-23. It is now a blue key-and-tower device on a
 * TRANSPARENT ground. The old Lease Linq monogram with its baked dark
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
  /**
   * The two lines under the `Leaseting` h1 on /solutions/leaseting, and they
   * must not say the same thing twice. The hero renders name, then `oneLiner`
   * in blueprint, then `description` in body grey, so a reader gets all three in
   * one glance and any overlap reads as padding.
   *
   * Division of labour: `oneLiner` is the OUTCOME, `description` is the SCOPE.
   * They were both scope until 2026-08-26, which made the second line the first
   * line with more words.
   *
   * `oneLiner` is also the og:description for this route. It has to stand alone
   * in a Facebook preview with no h1 above it.
   */
  oneLiner: "The month-end billing run, done in one pass.",
  description:
    "Units, tenants, leases, billing and collections in one system, fitted to your portfolio.",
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
 * Five entries, not six. Do not pad it back to a full row with something we do
 * not ship. (The app's own sidebar files Parking under Connected apps, which is
 * exactly the distinction being made here.)
 *
 * Descriptions name Philippine practice on purpose: SOA, association dues,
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
 * four bands down. Built in HTML, not captured. A screenshot at this size would
 * be the one blurred thing in the first viewport, and this panel has to be the
 * sharpest.
 *
 * It is labelled "Example" for the same reason the app's own login screen labels
 * it: the page's next heading is "Real screens, not a mockup", and an unlabelled
 * reconstruction sitting above that line would make it false.
 *
 * `pointed` is the one row Kit is pointing at, and it is the only place colour
 * appears in the panel. Cerulean marks what is being pointed at (DESIGN.md,
 * Colour is state), which is why there is no red here even though the app
 * itself uses one. The palette has no danger hue and this is not the page to
 * invent one.
 *
 * Figures are Geist Mono. The display face has no `₱` (The Peso Rule).
 */
export const leasetingKitPreview = {
  /**
   * The neutral-expression Kit, not the smiling one the ink band uses. This is
   * the introduction, where Kit is stating what it does; the band further down
   * is the argument. Same character, two takes. The app's own login screen uses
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
 * window down 3.6x and left the app's 14px UI text at roughly 4px. The reason
 * the page read as low-quality was never the captures, it was the box they were
 * poured into. The carousel exists to keep that width while spending one screen
 * of scroll instead of four. Do not shrink a slide to make room for a peek of
 * its neighbours: the peek is what the reference design bought with narrow phone
 * art, and here it would cost the legibility the whole band is for.
 *
 * `tab` is the rail label and has to stay short: two or three words, because
 * four of them share the container. `title` is the selling line and does the
 * persuading; they are deliberately not the same string.
 *
 * These are 1x captures, so on a retina display they are being upscaled into a
 * 1088 CSS box. Reviewed and accepted: a 2x recapture buys less than it costs.
 * If one ever lands, drop it in at the same path and update `w`/`h`.
 *
 * TODO: a fifth chapter for the month-end billing run, once that screen is
 * rebuilt and captured. The claim itself already stands in the hero and in the
 * Billing & collections module and is fine to keep making. This is only about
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
    // The old second sentence, "nothing here is a rendering of a product that
    // does not exist yet", raised the doubt it was answering. A reader who had
    // not wondered whether this was vapourware now has.
    subtitle: "The working build, captured as it runs.",
  },
  chapters: [
    {
      numeral: "I",
      tab: "Morning view",
      title: "You land, and it has already checked",
      note: "Kit swept the portfolio overnight. What needs a decision is waiting at the top.",
      src: "/assets/products/leaseting/screen-dashboard.png",
      w: 1917,
      h: 953,
      alt: "The Leaseting dashboard: Kit flagging overdue rent, with portfolio, occupancy, unpaid and overdue totals beneath it.",
    },
    {
      numeral: "II",
      tab: "Floor plan",
      title: "See the building, not a spreadsheet row",
      note: "Every unit shaded by status. Click one and its lease, tenant and unpaid bills open beside it.",
      src: "/assets/products/leaseting/screen-floor-plan.png",
      w: 1918,
      h: 955,
      alt: "A building floor plan in Leaseting with units shaded by status, and a unit panel open showing its lease, tenant and outstanding bills.",
    },
    {
      numeral: "III",
      tab: "Tenant ledger",
      title: "Every peso, dated, and never argued about again",
      note: "One tenant, their whole billing history, and what is still owed. The ledger that replaces the Viber thread.",
      src: "/assets/products/leaseting/screen-tenant-profile.png",
      w: 1918,
      h: 955,
      alt: "A tenant profile in Leaseting showing outstanding balance, unpaid bill count, next due date and a dated billing history of rent and utilities.",
    },
    {
      numeral: "IV",
      tab: "Move-in",
      title: "A move-in that already knows the rules here",
      note: "Eight steps to turnover, with advance and deposit counted in months. The way it is actually done here.",
      src: "/assets/products/leaseting/screen-tenant-onboarding.png",
      w: 1916,
      h: 952,
      alt: "Tenant onboarding in Leaseting, step 5 of 8: advance rent and security deposit entered in months, with the total due at move-in calculated beneath.",
    },
  ],
} as const;

/**
 * The Kit band: the page's one ink band before the CTA, and the section that
 * makes the "digital to intelligent" turn. Reworked 2026-09-08 to be understood
 * early and cost little scroll.
 *
 * The hierarchy is deliberate. `eyebrow` is no longer a kicker: it is promoted
 * to the display-size hook, the first line a reader takes in. `title`/`accent`
 * are the supporting headline beneath it, and `body` is the lead. The old build
 * ran the other way (tiny eyebrow, headline, then four cards and three images),
 * which buried the claim.
 *
 * Three proofs, in the order a sceptic asks for them: what Kit raises unprompted,
 * what it answers when asked, and what it hands over at the end. Held to three
 * and kept short on purpose. A fourth about the delinquency/churn score is true
 * and shipped, but it was cut to keep the band lean; if it comes back it goes
 * last, not first.
 *
 * `hero` is one composite standing in for what used to be an Ask Kit screenshot
 * plus two document plates. It is an explainer graphic, not a raw screen, which
 * is why it can sit here without arguing against the "Real screens, not a
 * mockup" carousel above.
 *
 * No "Coming next" line any more. The page presents a finished product, so an
 * unreleased capability (the ID-reading step) is simply not mentioned rather
 * than mentioned-and-marked. That keeps the honesty rule satisfied by omission.
 *
 * `caution` is the app's own hedge, quoted rather than paraphrased, and it sits
 * under the image. It belongs on the page for the same reason it belongs in the
 * product: an assistant that tells you to check its figures is more credible
 * than one that does not, and the reader is a property owner who has been burned
 * by a spreadsheet before.
 */
export const leasetingKit = {
  eyebrow: "From digital to intelligent enterprise systems",
  title: "A filing cabinet cannot tell you",
  accent: "who is about to fall behind.",
  body: "Most property software only shows what someone typed in. Kit works from your live records: it flags what needs you, answers in plain language, and builds the file when you ask.",
  caution: "Kit reads your own records. Check figures before you act.",
  abilities: [
    {
      title: "Notices first",
      description:
        "Overdue rent, a lease about to end, an empty unit. Raised before anyone opens a report.",
    },
    {
      title: "Answers from your books",
      description:
        "Ask who’s behind this month. It reads the data, not a help article.",
    },
    {
      title: "Builds the file",
      description:
        "/document returns a real spreadsheet or a notice on your letterhead. Refine it before it goes out.",
    },
  ],
  art: {
    src: "/assets/products/leaseting/kit-full.png",
    w: 1536,
    h: 2048,
    alt: "Kit, a key-shaped character wearing a tie.",
  },
  /**
   * One composite in place of the old screenshot-plus-two-document-plates. It is
   * an explainer graphic (speech bubbles, numbered beats, a document being
   * generated), obviously not a raw screen. 3840x2160, so `quality={90}` and its
   * real w/h both matter: Next reserves the box from the dimensions and
   * re-encodes UI text badly at the default 75.
   */
  hero: {
    src: "/assets/products/leaseting/kit-hero.png",
    w: 3840,
    h: 2160,
    alt: "Kit at work: answering a plain-language question about who has an unpaid balance, filtering tenants by a typed request for balances over ₱3,500, and generating a spreadsheet and a letterheaded notice on request.",
  },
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
