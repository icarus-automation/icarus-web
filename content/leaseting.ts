import {
  Wallet,
  Building2,
  Users,
  FileSignature,
  SquareParking,
  Sparkles,
  type LucideIcon,
} from "lucide-react";

/**
 * Leaseting (formerly Lease Linq, renamed 2026-08-10) is a real-estate
 * operations system. The app is still in development and every deployment is
 * customised to the client, so there is intentionally NO public pricing and NO
 * live/demo URL — the only CTA is to book a demo. Pricing is not settled; do not
 * publish a figure, a tier, or a "starting at" here even as a placeholder.
 *
 * `leaseting.com` is the future domain. It does not resolve yet: never link it.
 *
 * The mark is still the old Lease Linq monogram, kept by decision until the new
 * one is drawn. It is a raster with a baked dark background, so always render it
 * on a dark (bg-ink) surface and cover the tile rather than padding it.
 */
export const leaseting = {
  name: "Leaseting",
  slug: "leaseting",
  logo: "/assets/products/leaseting-mark.png",
  status: "In development",
  oneLiner:
    "Units, tenants, leases, parking and collections, run from one system.",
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
      "A live floor plan per building. Occupied, vacant and overdue read at a glance.",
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
    icon: SquareParking,
    title: "Parking",
    description:
      "Slots, assignments and utilisation, tied to the unit and the lease that hold them.",
  },
  {
    icon: Sparkles,
    title: "Kit, your assistant",
    description:
      "Overdue rent, expiring leases and vacant units surface on their own, before you go looking.",
  },
];

/**
 * Screenshots of the working build, exactly as captured. They are not cropped,
 * retouched, or composited, and they should not be: they are placeholders that
 * get replaced wholesale as the app is polished, so any edit here is work thrown
 * away twice. Drop a new capture in at the same path and update `w`/`h`.
 *
 * They live under `public/` and nowhere else. There is no master copy in
 * `app/_assets/` because these are not build inputs, they are rendered directly,
 * and a second copy is just a file to forget to update.
 *
 * Known: the app still shows the old Lease Linq wordmark in its sidebar. That
 * goes when the app itself is rebranded and these are recaptured.
 *
 * `w` and `h` are the real pixel dimensions. Next needs them to reserve the box,
 * and getting them wrong is a layout shift on the widest image on the page.
 *
 * Every caption says what the reader is looking at. A screenshot with no caption
 * makes them work out the point for themselves, and most will not bother.
 */
export const leasetingShots = {
  heading: {
    title: "Real screens,",
    accent: "not a mockup",
    subtitle:
      "Leaseting is still in development, so this is the working build with sample data in it. Nothing here is a rendering of a product that does not exist yet.",
  },
  lead: {
    src: "/assets/products/leaseting/screen-dashboard.png",
    w: 1919,
    h: 955,
    alt: "The Leaseting dashboard: Kit flagging overdue rent, with portfolio, occupancy, unpaid and overdue totals beneath it.",
    caption:
      "The morning view. Kit surfaces what needs attention before anyone goes looking, and the portfolio totals sit right under it.",
  },
  supporting: [
    {
      src: "/assets/products/leaseting/screen-floor-plan.png",
      w: 1918,
      h: 954,
      alt: "A building floor plan in Leaseting with units shaded by status, and a unit panel open showing its lease, tenant and outstanding bills.",
      caption:
        "A floor plan per building. Settled, overdue and vacant read at a glance, and a unit opens with its lease, tenant and outstanding bills.",
    },
    {
      src: "/assets/products/leaseting/screen-portfolio-report.png",
      w: 1920,
      h: 953,
      alt: "The Portfolio Overview report in Leaseting, showing monthly collections, overdue aging and occupancy per property.",
      caption:
        "Portfolio Overview: collections by month, overdue aging, and occupancy per property, as of any date you pick.",
    },
  ],
} as const;

/**
 * The Kit band. Claims are held to what the build actually does today: Kit
 * raises events on a nightly sweep and drafts text on request. It cannot yet
 * answer questions against your records, and the Ask Kit screen says so in its
 * own header, so nothing here may imply otherwise.
 */
export const leasetingKit = {
  title: "Kit notices",
  accent: "before you do",
  body: "Overdue rent, a lease expiring in sixty days, a unit that has been empty too long. Kit raises them one at a time in plain language, on a nightly sweep, so nothing sits waiting for someone to think of checking. Ask it to write the tenant reminder and it will draft that too.",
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
    alt: "The Ask Kit screen, with Kit drafting a polite rent reminder for a tenant who is two weeks late.",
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
