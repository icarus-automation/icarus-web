// Hub-page data for /solutions. One even grid, sized for three columns: every
// solution gets the identical card, with no featured cell and no primary /
// secondary split. Adding a solution is one object in `solutions` and nothing
// else. The grid centres whatever is in the list, so two entries and six both
// read as deliberate.
//
// Only things we have actually built belong on this list. `status` is optional
// and means one thing. "Live": there is a public way to buy this today. Keep
// Inv has one; Leaseting does not, and rather than invent a maturity label for
// it the field is simply left off. A card with no status is not missing data,
// it is a card whose pricing line is the only availability fact worth stating.
// Leaseting also carries no figure in `pricing`. Every deployment is scoped
// to the client, so the number comes out of the demo, never off this page.

/**
 * Not a hero. `title` is written to run one line at lg and up, and `subtitle`
 * to run three at a ~512px measure. Growing either pushes the cards down, which
 * is the one thing this page must not do.
 */
export const solutionsHeader = {
  /** Laurel kicker. Uppercased by CSS; the page's one gilt element. */
  kicker: "Solutions",
  /**
   * Rendered as one h1; `accent` is the tail phrase carrying the blueprint.
   *
   * "already running" is doing the work "real businesses" used to pretend to do.
   * The old line's differentiator was the word "real", which is an intensifier
   * rather than a claim; every vendor says real. Deployment is the claim, and
   * it is one we can back: 8 builds live, 6 named clients in the strip on the
   * home page.
   */
  title: "Software already running",
  accent: "in Philippine businesses",
  // The old second sentence was a stage direction, "have a look and see if one
  // of them sounds like yours", which describes what a grid is for to a reader
  // already looking at the grid.
  subtitle: "For businesses that got tired of doing it by hand.",
} as const;

export type Solution = {
  name: string;
  /** Opens by naming who it is for, then what it does. Around 20-25 words. */
  blurb: string;
  /** Where the product actually is today. */
  status?: "Live";
  /** Money in plain language. A peso figure only where one is published. */
  pricing: string;
  href: string;
  /**
   * The square product mark, used at small sizes everywhere else on the site:
   * the detail hero, the industry page cards, and `lib/schema.ts`. Both marks
   * are rasters with their own baked background, so they get covered onto a
   * tile, never padded onto a ground.
   */
  logo: string;
  /**
   * The 4:3 plate for this grid, and only this grid. Each is composited ahead of
   * time onto the same ground, so a row of cards reads as one set instead of two
   * unrelated product shots fighting each other. That is what retired the old
   * per-solution `tile` colour: with a shared ground there is nothing left for
   * the card to decide. See `public/assets/thumbnails/README.md`.
   */
  thumbnail: string;
};

export const solutions: Solution[] = [
  {
    name: "Leaseting",
    blurb:
      "For property teams still running on spreadsheets. Units, tenants, leases and the month-end billing run, in one place.",
    // No `status`: see the note above the type.
    pricing: "Quoted after the demo",
    href: "/solutions/leaseting",
    logo: "/assets/products/leaseting-mark.png",
    thumbnail: "/assets/thumbnails/leaseting.png",
  },
  {
    name: "Keep Inv",
    blurb:
      "For shops that never quite know what’s on the shelf. Inventory, a POS staff learn in an afternoon, RFID audits in seconds.",
    status: "Live",
    pricing: "From ₱1,499, one payment",
    href: "/solutions/keepinv",
    logo: "/assets/products/keep-inv-mark.png",
    thumbnail: "/assets/thumbnails/keep-inv.png",
  },
];

/**
 * For the visitor whose problem is not on the list. One quiet line under the
 * grid, deliberately not a section of its own. The custom work is most of what
 * we do, but this page is here to be browsed, not pitched at.
 */
export const solutionsFallback = {
  text: "Nothing here matches how your business runs? That’s usually where we start.",
  linkLabel: "Tell us about it",
} as const;
