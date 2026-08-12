import { clients } from "./clients.generated";

/**
 * Real, attributed testimonials. Every one of these came from a named person
 * about work we actually delivered.
 *
 * Two rules, and neither bends:
 *
 *   1. **Quotes are verbatim.** Lowercase sentence starts, loose grammar and
 *      typos all stay exactly as written. A tidied quote reads as copy we wrote
 *      ourselves, which is the one thing a testimonial cannot afford to look
 *      like. Do not "fix" these.
 *   2. **Nothing is added that the person did not say or the client did not
 *      confirm.** No invented job titles, no invented company names, no
 *      rounded-up figures.
 *
 * The two Trustpilot entries carry a public link, so a reader can check them.
 * Anything without a public source has to be attributable some other way, which
 * is why Irene's carries her client's logo.
 */
export type Testimonial = {
  quote: string;
  name: string;
  /** What they run or what we built them. Never a title we made up. */
  context: string;
  avatar: string;
  avatarAlt: string;
  /** Public, checkable link to the review. Omitted when there is not one. */
  source?: { label: string; href: string };
};

const lugawJuan = clients.find((client) => client.name === "Lugaw Juan")!;

/**
 * The Keep Inv customer, on the Keep Inv page. The figure is the point: this is
 * Principle 1 (the price gap is the product) with a real number attached to a
 * real name, which is worth more than any amount of copy claiming it.
 *
 * `spend` is exactly what the client reported and nothing more. Do not break the
 * total into per-item prices; we were told a total and a scope, and inventing
 * the arithmetic between them would be fabricating a price list.
 */
export const keepInvTestimonial = {
  quote:
    "The POS system has made our daily transactions much faster and easier to manage. It’s simple to use, reliable, and has helped us keep better track of our sales and inventory",
  name: "Irene Caleda",
  context: "Lugaw Juan",
  avatar: lugawJuan.logo,
  avatarAlt: "Lugaw Juan",
  avatarW: lugawJuan.w,
  avatarH: lugawJuan.h,
  spend: {
    label: "What it cost her",
    /** Geist Mono, never the display face: the display face has no peso sign. */
    total: "₱4,850",
    scope: "One POS system and two receipt printers, hardware included.",
  },
} as const;

/**
 * Trustpilot reviews for Usher, the attendance and registration system we built.
 * A different engagement from either product, which is the reason they belong on
 * the home page rather than on a product page: they are evidence about us, not
 * about Keep Inv or Leaseting.
 */
export const trustpilotTestimonials: readonly Testimonial[] = [
  {
    quote:
      "My experience about using the website is very useful and very easy to use. before we use traditional way of registration using manual writing, counting but now through the usher website everything is on the website. the system gives us on time report.",
    name: "Justin Egonia",
    context: "Usher, attendance and registration system",
    avatar: "/assets/illustrations/bust-classical-man.png",
    avatarAlt: "",
    source: {
      label: "Read on Trustpilot",
      href: "https://www.trustpilot.com/reviews/691d13974131c20d7770f8b2",
    },
  },
  {
    quote:
      "The system has serves it's purpose. It is a big help for us since we were use to manual recording our numbers of attendees. It makes us sufficient and effectively do our weekly reports on a timely bases because every details are already within the system. Having a full access of the datas we need with just one click using our smartphone help us everytime we are ask with our reports. It also help us reduce the use of papers for our reports.",
    name: "Janine Yvonne",
    context: "Usher, attendance and registration system",
    avatar: "/assets/illustrations/bust-classical-woman.png",
    avatarAlt: "",
    source: {
      label: "Read on Trustpilot",
      href: "https://www.trustpilot.com/reviews/691d445f8d93c25a3f9b5c0d",
    },
  },
];

/** Section copy for the home band. */
export const testimonialsHeader = {
  title: "In their own",
  accent: "words",
  subtitle:
    "Reviews left by people who use what we built. Both are public on Trustpilot, so you can check them yourself.",
} as const;
