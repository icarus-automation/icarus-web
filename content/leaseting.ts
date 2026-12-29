/**
 * Which ground a product mark needs, and a fact about the artwork rather than a
 * style choice. "dark" means the raster carries its own baked background and has
 * to cover an ink tile; "light" means it is transparent and has to be padded
 * onto a light one.
 */
export type LogoGround = "dark" | "light";

/**
 * `messengerUrl` is `https://m.me/<id>`, with the same Page ID as `site.facebook`
 * in `content/site.ts`, so change the two together.
 * `promoVideoUrl` takes the link from YouTube's Share button, tracking token
 * included. `promoVideoId` below reads the ID out of it.
 */
export const leasetingLaunchConfig = {
  messengerUrl: "https://m.me/61582103931111",
  promoVideoUrl: "https://youtu.be/bueYQD2Rbc4",
} as const;

/** The 11-character ID inside any YouTube link: youtu.be, watch, or shorts. */
export const promoVideoId =
  leasetingLaunchConfig.promoVideoUrl.match(
    /(?:youtu\.be\/|[?&]v=|\/shorts\/|\/embed\/)([\w-]{11})/,
  )?.[1] ?? "";

/** The message Messenger opens with. The visitor can edit it before sending. */
const starterMessage =
  "Hi po! Interested ako sa Leaseting para sa property namin. Magkano po at paano mag-start?";

export const messengerHref = `${leasetingLaunchConfig.messengerUrl}?text=${encodeURIComponent(starterMessage)}`;

/**
 * Leaseting is a one-time payment during the launch promo, with no limit on units
 * or properties, and it moves to a subscription soon. The trust strip, the FAQ,
 * the closing, the page's meta description, and the home page's featured product
 * in `content/featured.ts` all say so, so change them together. Do not publish a
 * figure, a tier, a "starting at", or a date for the change, even as a
 * placeholder. There is no demo URL, and no `status` either, because the page
 * shows the working screens.
 *
 * `leaseting.com` is the future domain. It does not resolve yet, so never link it.
 */
export const leaseting = {
  name: "Leaseting",
  slug: "leaseting",
  logo: "/assets/products/leaseting-mark.png",
  /** Transparent art: pad it onto a light tile, never cover a dark one. */
  logoGround: "light",
} as const;

export const leasetingCta = {
  messenger: "Message us on Messenger",
  /** For the navbar, where the full label does not fit at 1024px. */
  messengerShort: "Message us",
  email: "Email us",
  replyTime: "Usually replies within a few hours",
} as const;

/**
 * The headline is the promo video's closing line, word for word. A visitor who
 * taps the ad reads the same sentence again here, so change the two together.
 */
export const leasetingHero = {
  title: "Know who's paid.",
  accent: "At a glance.",
  description:
    "Track your units, GCash payments, and overdue rent without searching through spreadsheets and Messenger threads.",
} as const;

/** Facts only. No client logos and no numbers until there are real ones. */
export const leasetingTrust = [
  "Built for Philippine rentals",
  "Automatic payment reminders to tenants",
  "Spreadsheet migration and staff training included",
  "One-time launch price, unlimited units and properties",
] as const;

export const leasetingDemo = {
  title: "Try it yourself.",
  label: "Leaseting floor plan demo",
  still: {
    desktop: "/assets/leaseting/demo-desktop.png",
    mobile: "/assets/leaseting/demo-mobile.png",
    alt: "Floor 3 in the Leaseting demo. Units 3A, 3B, 3D, 3G, and 3H are paid, 3C and 3E are vacant, and 3F is overdue by ₱18,500.",
  },
} as const;

export const SCREEN_W = 1920;
export const SCREEN_H = 1072;
export const PHONE_W = 384;
export const PHONE_H = 854;
export const TERMINAL_W = 525;
export const TERMINAL_H = 1320;

/**
 * A capture that spreads out from behind the floor plan. A `window` is a
 * 1920x1072 capture of the app and a `phone` a 384x854 one. The `terminal` is a
 * 525x1320 cutout of the whole device, so it gets no frame. `label` is the only
 * text beside a screen, so keep it under about 34 characters. A line break in it
 * is kept, for a label that is wider than its device.
 */
export type LeasetingScreen = {
  id: "ledger" | "residence" | "drawer" | "kit" | "dashboard" | "terminal" | "parking";
  kind: "window" | "phone" | "terminal";
  label: string;
  src: string;
  alt: string;
};

/** `screens` only show from 1024px. Below that the floor plan stands alone. */
export const leasetingScreens: {
  title: string;
  accent: string;
  note: string;
  plan: { src: string; alt: string };
  screens: readonly LeasetingScreen[];
} = {
  title: "Every screen,",
  accent: "one floor plan.",
  note: "Real Leaseting screens, filled with sample data.",
  plan: {
    src: "/assets/leaseting/floor-plan.png",
    alt: "The ground floor of a boarding house in Leaseting. Five units are shaded blue for vacant, two red for overdue, and one green for settled.",
  },
  screens: [
    {
      id: "ledger",
      kind: "window",
      label: "Every peso per tenant",
      src: "/assets/leaseting/tenant-ledger.png",
      alt: "A tenant's page in Leaseting. The outstanding balance is ₱5,000, with a billing history of one overdue and two paid rent bills, and a note that the tenant pays about 13 days later each month.",
    },
    {
      id: "residence",
      kind: "phone",
      label: "Tenants see their balance",
      src: "/assets/leaseting/residence-care.jpg",
      alt: "The Residence Care home screen on a phone. It shows the tenant's unit, a balance of ₱10,600, four overdue bills, and a Pay next bill button.",
    },
    {
      id: "drawer",
      kind: "window",
      label: "Tap a unit, see what's owed",
      src: "/assets/leaseting/floor-plan-drawer.png",
      alt: "The same floor with Unit 107 opened. A panel lists its lease dates, monthly rent of ₱4,200, tenant contact details, and overdue bills, each with a Record payment button.",
    },
    {
      id: "kit",
      kind: "window",
      label: "Ask Kit for an unpaid list",
      src: "/assets/leaseting/ask-kit.png",
      alt: "The Ask Kit page in Leaseting. Suggested requests include who has an unpaid balance right now, and a document listing unpaid tenants with their contact numbers.",
    },
    {
      id: "dashboard",
      kind: "window",
      label: "Your morning at a glance",
      src: "/assets/leaseting/dashboard.png",
      alt: "The Leaseting dashboard. Kit says Ana Reyes in Unit 104 is 25 days past due on ₱5,000 of rent, above totals for properties, occupancy, unpaid bills, and overdue amounts.",
    },
    {
      id: "terminal",
      kind: "terminal",
      label: "Parking gate:\nlog cars in and out",
      src: "/assets/leaseting/parking-terminal-device.png",
      alt: "A handheld parking terminal with a receipt printer, running the gate attendant app. It shows ₱300 cash expected this shift, five entries, three paid exits, and buttons for Vehicle in, Vehicle out, and End shift.",
    },
    {
      id: "parking",
      kind: "window",
      label: "Who's parked, and who paid",
      src: "/assets/leaseting/parking-overview.png",
      alt: "Parking Overview in Leaseting. Totals for vehicles in park, collections, voids, and cash to verify sit above a table of parked vehicles.",
    },
  ],
};

export const leasetingOperations = {
  title: "Stop chasing rent.",
  accent: "Leaseting texts for you.",
  items: [
    {
      title: "Automatic payment reminders by SMS",
      text: "Tenants get a text 3 days before the due date, on the due date, then every week while unpaid. Staff can also send one from any bill.",
    },
    {
      title: "GCash, Maya, and bank transfers, with proof",
      text: "Each screenshot arrives with the tenant, the unit, and the bill it pays. You approve it and the payment is recorded.",
    },
    {
      title: "Acknowledgement receipts by email",
      text: "The tenant gets one when you record a payment or approve a proof.",
    },
    {
      title: "Automatic rent bills and late fees",
      text: "Rent bills post on schedule, and late fees follow your policy.",
    },
    {
      title: "Advance and deposit, counted in months",
      text: "Enter 1+2, 2+1, or whatever your contract says. Leaseting multiplies it by the monthly rent and creates both bills.",
    },
    {
      title: "SOA and Notice of Unpaid Balance",
      text: "The Statement of Account downloads as an Excel file. The notice is a PDF with a letterhead and signature lines.",
    },
    {
      title: "Electricity and water billing",
      text: "Bills are calculated from each unit's meter reading.",
    },
    {
      title: "Reports with CSV export",
      text: "A/R Aging, Delinquency, Deposits Held, and Revenue by Tenant.",
    },
    {
      title: "Your Excel files, moved by us",
      text: "Send the spreadsheets you use now. We move your units, tenants, and balances, then train your staff.",
    },
    {
      title: "Kit's morning brief",
      text: "Your dashboard opens each morning with the most urgent item.",
    },
  ],
  /** The advance and deposit item, worked out. 1 month plus 2 months. */
  example: {
    caption: "Move-in at 1+2, for ₱18,500 rent",
    rows: [
      { label: "1 month advance", amount: "₱18,500" },
      { label: "2 months deposit", amount: "₱37,000" },
    ],
    total: { label: "Due at move-in", amount: "₱55,500" },
  },
  notice: {
    src: "/assets/products/leaseting/doc-notice-pdf.png",
    w: 589,
    h: 834,
    alt: "A Notice of Unpaid Balance made in Leaseting, with a letterhead, the tenant, unit, due date, and balance, and lines for prepared by and received by.",
    caption: "A Notice of Unpaid Balance made in Leaseting, with sample data.",
  },
} as const;

/**
 * Short and plain, like the Keep Inv FAQ. The page publishes the same list as
 * FAQPage structured data. The setup time and the bug terms are the ones in the
 * site FAQ in `content/site.ts`, so change them together. Leaseting has no live
 * client yet, so do not write "usually" or cite a past setup.
 */
export const leasetingFaqs = [
  {
    question: "We run on Excel and Messenger. Is it hard to switch?",
    answer:
      "No. Send us the Excel files you use now, and we move your units, tenants, and balances for you.",
  },
  {
    question: "How much is Leaseting?",
    answer:
      "It's one payment right now, with no limit on units or properties. This is a launch promo and we're moving to a subscription soon, so message us for the current price.",
  },
  {
    question: "How long does setup take?",
    answer:
      "A few weeks, depending on how many units and records you have. Migration and staff training are included, and we give you a date once we see your files.",
  },
  {
    question: "Does it remind tenants to pay?",
    answer:
      "Yes. Tenants get an automatic text before the due date, on the due date, and every week while unpaid. Once you record the payment, they get an acknowledgement receipt by email.",
  },
  {
    question: "Who owns our data?",
    answer:
      "You do. Your records are kept separate from other companies', and you can download your reports as CSV.",
  },
  {
    question: "What if something breaks, or we want a change?",
    answer:
      "Message us. Bug fixes are free with no limit, and if you want something added, we tell you the cost before we start.",
  },
] as const;

export const leasetingClosing = {
  title: "Pay once while the launch promo lasts.",
  description:
    "One payment covers all your units and properties, with no limit. Leaseting is moving to a subscription soon.",
} as const;
