import type { OgCard } from "@/lib/og";

/**
 * Copy for the social cards, keyed by route. The layout lives in lib/og.tsx;
 * this is the part worth rewriting when a post underperforms.
 *
 * Writing rules, learned from how these actually get seen:
 *
 *   - Messenger and Viber render the card small. The headline has to land at
 *     thumbnail size, so it is two short lines, not one long one.
 *   - Line breaks are authored. Keep each line under ~18 characters to hold the
 *     largest type size; lib/og.tsx steps the size down past that rather than
 *     letting a line collide with the emblem.
 *   - The second line carries the blueprint accent, so put the payoff there.
 *   - The display face has no peso glyph. Prices belong in `sub`, set in Inter.
 *   - `sub` earns the click the headline won. Concrete, under ~110 characters.
 */
export const ogCards = {
  home: {
    kicker: "Automation · Custom Systems · IoT",
    lines: ["Automation that works", { text: "as hard as you do.", accent: true }],
    // Matches the hero's own subhead, so the sentence that earned the click is
    // the sentence waiting on the page. Going digital is what every other shop
    // in this market sells, and most of it has been bought once already; doing
    // the work is the turn.
    sub: "Most systems just move your work onto a screen. Ours do the work, at a price a Philippine business can pay.",
  },

  // Matches the page's own h1, so a click from Facebook lands on the line it
  // was promised.
  solutions: {
    kicker: "Solutions",
    lines: ["Systems that are", { text: "already running.", accent: true }],
    sub: "Keep Inv for inventory and POS, Leaseting for property operations, custom builds for everything else.",
    cta: "See our solutions",
  },

  // Problem-led, matching how the hub card frames it in content/solutions.ts.
  // No price in the sub: Leaseting is scoped per client and deliberately has no
  // public pricing.
  leaseting: {
    kicker: "Leaseting · Real-Estate Operations",
    lines: ["Property run on", { text: "spreadsheets?", accent: true }],
    sub: "Units, tenants, leases and collections in one system. The month-end run in one pass, not a week.",
  },

  keepinv: {
    kicker: "Keep Inv · Inventory & POS",
    lines: ["Audit a warehouse", { text: "in seconds.", accent: true }],
    sub: "RFID inventory and POS from ₱1,499, paid once. No subscription, hardware bundles available.",
    cta: "See Keep Inv",
  },

  // The vertical card, not the product card: it has to land for a property
  // manager who has never heard of Leaseting. The pain goes in the headline,
  // the scope in the sub.
  //
  // The headline stays a question on purpose. The page's h1 is now "Every unit,
  // tenant and payment in one system", so the card asks and the landing page
  // answers. That is the message match you want from a feed click, not a
  // mismatch. Do not "fix" it by restating the h1 here.
  realEstate: {
    kicker: "Real Estate · Philippines",
    lines: ["A spreadsheet", { text: "per building?", accent: true }],
    sub: "Units, tenants, leases and collections in one system. Month-end billing in one pass, not a week.",
    cta: "See what we build",
  },

  // The enemy is pricing that scales with the business, not recurring billing,
  // so the headline has to be about growing, not about paying.
  philosophy: {
    kicker: "Never priced by the head",
    lines: ["Grow.", { text: "The bill stays put.", accent: true }],
    sub: "Per seat, per unit, per property: you get charged for the growth you bought the software to get.",
    cta: "Read our philosophy",
  },

  faq: {
    kicker: "Frequently asked",
    lines: ["Straight answers,", { text: "no vague “soon.”", accent: true }],
    sub: "Timelines, payment terms, hardware, and what happens the day you need something changed.",
    cta: "Read the FAQ",
  },

  contact: {
    kicker: "Free demo · 30 minutes",
    lines: ["Thirty minutes.", { text: "No obligation.", accent: true }],
    sub: "Book a free demo in Tagalog or English. We map what to automate and send a clear quote.",
    cta: "Pick a time",
  },

  successStories: {
    kicker: "Success stories",
    lines: ["Businesses", { text: "already in flight.", accent: true }],
    sub: "We're documenting what our clients built with us. The first stories land here soon.",
    cta: "Book a Free Demo",
  },
} as const satisfies Record<string, OgCard>;
