import {
  LayoutGrid,
  MessageSquareText,
  Radio,
  ShieldCheck,
  Wallet,
  type LucideIcon,
} from "lucide-react";
import {
  SCREEN_H,
  SCREEN_W,
  leaseting,
  leasetingScreens,
} from "@/content/leaseting";

/** The product on the home page. Change this one line to feature the other. */
const featured: keyof typeof products = "leaseting";

/**
 * What fills the picture side of the section. A `mark` is square product art that
 * fills a square tile. A `window` is an app screenshot at its own proportions,
 * under a bar with the product's logo and name.
 */
type FeaturedVisual =
  | { kind: "mark"; src: string; alt: string }
  | {
      kind: "window";
      src: string;
      alt: string;
      width: number;
      height: number;
      name: string;
      logo: string;
    };

export type FeaturedProduct = {
  /** Product name first, then what it does. Marcellus has no peso sign. */
  title: string;
  description: string;
  highlights: readonly {
    icon: LucideIcon;
    title: string;
    description: string;
  }[];
  cta: { label: string; href: string };
  visual: FeaturedVisual;
};

const products = {
  // The launch promo line follows the rule above `leaseting` in
  // `content/leaseting.ts`: no figure, and no date for the subscription.
  leaseting: {
    title: "Leaseting. Know who's paid, room by room.",
    description:
      "Property management for Philippine landlords: units, tenants, bills, and GCash payments in one place.",
    highlights: [
      {
        icon: LayoutGrid,
        title: "See who's paid at a glance",
        description: "Every unit on the floor plan, colored by payment status.",
      },
      {
        icon: MessageSquareText,
        title: "Automatic SMS reminders",
        description:
          "Tenants get a text before the due date, on it, and weekly while unpaid.",
      },
      {
        icon: Wallet,
        title: "One-time payment, launch promo",
        description:
          "No limit on units or properties. Subscription pricing is coming soon.",
      },
    ],
    cta: { label: "See how Leaseting works", href: "/solutions/leaseting" },
    visual: {
      kind: "window",
      ...leasetingScreens.plan,
      width: SCREEN_W,
      height: SCREEN_H,
      name: leaseting.name,
      logo: leaseting.logo,
    },
  },
  keepInv: {
    title: "Keep Inv. Inventory and POS, priced for a small shop.",
    description:
      "Inventory, a point of sale, printers, barcode, and handheld RFID. Running in shops today.",
    highlights: [
      {
        icon: Radio,
        title: "RFID audits in seconds",
        description:
          "Scan thousands of assets in one sweep. Anything missing shows up.",
      },
      {
        icon: Wallet,
        title: "₱1,499 lifetime access",
        description:
          "One payment, no subscription. Hardware bundles from ₱4,499.",
      },
      {
        icon: ShieldCheck,
        title: "Missing stock shows up",
        description:
          "Every movement is recorded, so missing stock and staff theft show up.",
      },
    ],
    cta: { label: "See pricing & features", href: "/solutions/keepinv" },
    visual: {
      kind: "mark",
      src: "/assets/products/keep-inv-mark.png",
      alt: "Keep Inv logo",
    },
  },
} satisfies Record<string, FeaturedProduct>;

export const featuredProduct: FeaturedProduct = products[featured];
