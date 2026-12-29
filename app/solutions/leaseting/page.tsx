import type { Metadata } from "next";
import { leaseting, leasetingFaqs } from "@/content/leaseting";
import { LeasetingHero } from "@/components/leaseting/hero";
import { LeasetingTrustStrip } from "@/components/leaseting/trust-strip";
import { LeasetingScreens } from "@/components/leaseting/screens";
import { LeasetingTryIt } from "@/components/leaseting/try-it";
import { LeasetingOperations } from "@/components/leaseting/operations";
import { LeasetingFaq } from "@/components/leaseting/faq";
import { LeasetingClosing } from "@/components/leaseting/closing";
import { JsonLd } from "@/components/seo/json-ld";
import { breadcrumbs, faqPage } from "@/lib/schema";
import { pageOpenGraph } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Leaseting: Property Management Philippines",
  description:
    "See who's paid, who's overdue, and what's vacant. Track rent and GCash for Philippine rentals. One-time launch price, no limit on units or properties.",
  alternates: { canonical: "/solutions/leaseting" },
  openGraph: pageOpenGraph({
    title: "Know who's paid. At a glance.",
    description:
      "Track units, GCash payments, and overdue rent for your Philippine rentals. Message us on Messenger.",
    url: "/solutions/leaseting",
  }),
};

/**
 * The landing page for the Leaseting promo video. The main button is always
 * Messenger and the second is always email, and the pair is in the hero and in
 * the closing. There is no calendar link here.
 *
 *   hero        the video's closing line, the two buttons, and the video itself
 *   trust       four facts, no logos
 *   screens     the real floor plan, with the other screens spreading out around it
 *   try it      the Rive floor plan, where the visitor records a payment
 *   operations  the Philippine terms it handles, and what it does on its own
 *   faq         six questions about switching, price, and support
 *   closing     the launch promo and the two buttons
 */
export default function LeasetingPage() {
  return (
    <>
      {/* There is no SoftwareApplication schema because it needs an Offer, and
          Leaseting has no public price. */}
      <JsonLd data={faqPage(leasetingFaqs, "leaseting-faq")} />
      <JsonLd
        data={breadcrumbs([
          { name: "Solutions", path: "/solutions" },
          { name: leaseting.name, path: "/solutions/leaseting" },
        ])}
      />
      <LeasetingHero />
      <LeasetingTrustStrip />
      <LeasetingScreens />
      <LeasetingTryIt />
      <LeasetingOperations />
      <LeasetingFaq />
      <LeasetingClosing />
    </>
  );
}
