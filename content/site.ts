export const site = {
  // "Icarus Automation" was taken in DTI BNRS; registered name is "Icarus.Automation"
  name: "Icarus.Automation",
  shortName: "Icarus",
  // Canonical origin. Everything SEO-facing derives from this: metadataBase,
  // canonicals, og:url, sitemap.xml and robots.txt. It must match the property
  // verified in Google Search Console exactly, including the missing www —
  // Vercel redirects www to the apex, and a canonical that points at a redirect
  // wastes crawl budget.
  url: "https://icarusautomation.tech",
  // Bare host, for display in social cards and the footer.
  domain: "icarusautomation.tech",
  tagline: "Automation, custom systems & IoT for Philippine businesses",
  description:
    "Icarus.Automation builds n8n automations, custom web systems, IoT solutions, and affordable POS & inventory software for small businesses, startups, and corporations across the Philippines.",
  // The only literal. The footer, /contact and the Organization schema all read
  // this, and `lib/schema.ts` asserts it, so it has to stay visible on-page.
  email: "operations@icarusautomation.tech",
  facebook: "https://www.facebook.com/profile.php?id=61582103931111",
  // E.164 for schema.org and tel: links; the spaced form is for display.
  phone: "+639917897907",
  phoneDisplay: "+63 991 789 7907",
  location: "Philippines",
  city: "Manila",
  region: "Metro Manila",
  country: "PH",
  bookingUrl:
    "https://calendar.google.com/calendar/appointments/schedules/AcZssZ1tQxMU1vnxWf0ul9KSINyIZPw6TUURTds81TlWiROjVV2TAW1htKXVemctPRqZi5XszwlQiv1b?gv=true",
  cta: {
    label: "Book a Free Demo",
    href: "/contact",
  },
} as const;

export type NavItem = {
  label: string;
  href: string;
  /**
   * Renders as a mega-menu trigger on desktop instead of a plain link, and as a
   * labelled group in the mobile drawer. `href` is still the destination the
   * mobile row and the active state use.
   */
  menu?: boolean;
};

// No "Home": the logotype is the home link, and the row has to fit a sixth
// item plus the CTA at exactly 1024px, where the drawer breakpoint sits.
// Industries follows Solutions — the product line is the thing we are known
// for, the vertical is how someone who does not know us self-identifies.
export const nav: readonly NavItem[] = [
  { label: "Solutions", href: "/solutions" },
  { label: "Industries", href: "/industries/real-estate", menu: true },
  { label: "Philosophy", href: "/philosophy" },
  { label: "Success Stories", href: "/success-stories" },
  { label: "FAQ", href: "/faq" },
];

/**
 * Three, and the home grid renders all three — `lib/schema.ts` publishes this
 * same list as the service catalog, so an entry that is not on the page must not
 * be in here. Business Digitization was folded into Web & System Integration
 * rather than dropped: migration and staff training are still work we do, and
 * the FAQ says so on the page.
 *
 * `kicker` lives here rather than in the component so the label cannot drift out
 * of step with the entry it labels.
 */
export const services = [
  {
    icon: "workflow",
    kicker: "n8n + AI",
    plate: "services-plate-1.png",
    title: "Workflow Automation",
    description:
      "n8n-powered automations that run your repeatable work: daily marketing posts with AI-generated content and images, lead routing, and reports.",
    points: ["AI content pipelines", "Marketing on autopilot", "Zero missed tasks"],
  },
  {
    icon: "globe",
    kicker: "Web + systems",
    plate: "services-plate-2.png",
    title: "Web & System Integration",
    description:
      "Custom websites and internal systems built around how your business actually works, including moving what still lives on paper and in spreadsheets into them.",
    points: ["Custom web apps", "Third-party integrations", "Migration and training"],
  },
  {
    icon: "cpu",
    kicker: "Sensors + firmware",
    plate: "services-plate-3.png",
    title: "IoT & Embedded",
    description:
      "Hardware that talks to your software. Sensors, embedded devices, and the firmware and dashboards that make them useful.",
    points: ["Sensor networks", "Embedded firmware", "Live dashboards"],
  },
] as const;

export const processSteps = [
  {
    numeral: "I",
    title: "Discover",
    headline: "Find the updraft",
    image: "/assets/illustrations/process-1-discover.png",
    alt: "Daedalus fitting Icarus with hand-built wings, the blueprint drawn before the flight",
    description:
      "A free demo and consultation. We map the repetitive work, bottlenecks, and systems slowing you down.",
  },
  {
    numeral: "II",
    title: "Build",
    headline: "Forge the wings",
    image: "/assets/illustrations/process-2-build.png",
    alt: "Icarus poised at the cliff's edge, wings fully spread, in the moment before launch",
    description:
      "We design and build your automation, system, or device, with your feedback in the loop at every step.",
  },
  {
    numeral: "III",
    title: "Launch",
    headline: "Take to the sky",
    image: "/assets/illustrations/process-3-launch.png",
    alt: "Icarus in open flight, wings caught full in the updraft",
    description:
      "We deploy, integrate hardware, migrate data, and train your team until everything runs on its own.",
  },
  {
    numeral: "IV",
    title: "Support",
    headline: "Sustain the flight",
    image: "/assets/illustrations/process-4-support.png",
    alt: "Icarus climbing steadily skyward, wings holding a sustained ascent",
    description:
      "We stay with you: monitoring, changes, and new requests as your business grows.",
  },
] as const;

// Logos are pre-normalized and this list is generated — edit scripts/logos.json
// and run `npm run logos`, not the output. See scripts/normalize-logos.mjs.
export { clients } from "./clients.generated";

// Ordered the way the questions actually come up once someone has decided they
// want this: when, how do I pay, what happens later, do you bring the kit, and
// can we cope. No "how much does it cost" entry — a real number needs the scope
// from the demo, and the tiered prices that do exist live on the Keep Inv page.
export const faqs = [
  {
    question: "How soon can it go live?",
    answer:
      "Simple automations are usually running in 3 to 7 days. Bigger custom systems take a few weeks, depending on how many parts have to talk to each other. We set the timeline with you on the first call and give you a real date, not a vague “soon.”",
  },
  {
    question: "How does payment work?",
    answer:
      "Usually 50% to start and 50% on delivery. You can pay through GCash, PayMaya, or bank transfer, whichever is easiest on your end. You get the full quote before any work begins, so nothing arrives as a surprise later.",
  },
  {
    question: "What if I need changes after launch?",
    answer:
      "If it’s a bug, we fix it. No fee, no limit on revisions, that one is on us. For everything else we offer a maintenance agreement that covers updates, new feature requests, and keeping an eye on things as you grow. Without an agreement, a change request gets quoted on its own, starting at around ₱700 depending on how involved it is.",
  },
  {
    question: "Do you supply the hardware too?",
    answer:
      "Yes. Receipt and label printers, barcode scanners, handheld RFID readers. We source the right kit for your budget, install it, and make sure it works from day one so you are not chasing a second supplier.",
  },
  {
    question: "We’re not technical. Is that a problem?",
    answer:
      "Not at all, and most of the businesses we work with are not either. We handle the setup, move your existing records over, install the hardware on-site, and train your staff until they can run it without us. You tell us how the business works. The technical side is our job.",
  },
] as const;

/**
 * Rewritten 2026-08-10. The page used to argue "licensed, not subscribed" as a
 * company-wide position, which was never a claim the whole business could carry
 * and would break outright the day a product priced recurring.
 *
 * The argument now targets what actually costs a growing business money —
 * per-seat, per-unit, per-property pricing — which is true of every product here
 * regardless of how any one of them ends up priced. Keep Inv's one payment is
 * cited as the worked example, not as the promise: it is a published, durable
 * Keep Inv fact, and it stays one that only Keep Inv surfaces have to keep.
 *
 * Nothing here may state or imply a price for a product that has not settled on
 * one.
 */
export const philosophy = {
  kicker: "Never priced by the head",
  title: "Our Philosophy",
  lead: "You should never pay more for your software just because your business got bigger.",
  body: "We used to put this as “never subscribe.” That was half right. Recurring is not the part of a software bill that hurts. Pricing that grows with you is.",
  contrast:
    "Per seat, per unit, per property. Hire five people and the bill goes up. Take on another building and it goes up again. You end up charged for exactly the growth you bought the software to get. We don't price that way. Keep Inv is one payment and stays one payment, and where something genuinely has to be kept running we tell you what that costs up front. Never by the head.",
  legend: [
    {
      tone: "muted",
      label: "Priced per seat",
      note: "The bill tracks your headcount. Grow, and it grows with you.",
    },
    {
      tone: "brand",
      label: "Priced by the work",
      note: "Scoped once, to what we build. It doesn't move when you hire.",
    },
  ],
} as const;
