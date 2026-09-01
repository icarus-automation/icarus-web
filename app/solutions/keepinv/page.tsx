import type { Metadata } from "next";
import { KeepInvHero } from "@/components/keepinv/hero";
import { KeepInvVideo } from "@/components/keepinv/video";
import { KeepInvFeatures } from "@/components/keepinv/features";
import { KeepInvTestimonials } from "@/components/keepinv/testimonials";
import { KeepInvPricing } from "@/components/keepinv/pricing";
import { KeepInvFaq, keepinvFaqs } from "@/components/keepinv/faq";
import { CtaBand } from "@/components/home/cta-band";
import { JsonLd } from "@/components/seo/json-ld";
import { breadcrumbs, faqPage, keepinvSchema } from "@/lib/schema";
import { pageOpenGraph } from "@/lib/seo";

// This page is the landing target for Facebook ads — keep it self-contained
// with its own metadata and OG data.
export const metadata: Metadata = {
  // Leads with the product name and the two terms buyers actually search for.
  title: "Keep Inv: RFID Inventory & POS System",
  description:
    "Affordable inventory management with POS for Philippine businesses. Audit thousands of assets in seconds with RFID. ₱1,499 one-time for the software, ₱4,499 with a receipt printer. No subscription.",
  alternates: { canonical: "/solutions/keepinv" },
  openGraph: pageOpenGraph({
    title: "Audit a warehouse in seconds",
    description:
      "RFID inventory and POS from ₱1,499, paid once. No subscription, hardware bundles available.",
    url: "/solutions/keepinv",
  }),
};

/**
 * Ordered for a reader who arrived from an ad and knows nothing.
 *
 *   hero      the offer and the price, in the first screen
 *   video     proof it exists, before a single feature is claimed
 *   features  what "every feature included" actually means
 *   quote     a real name and a real receipt
 *   pricing   the ask, immediately after the proof
 *   faq       the last five doubts, so none of them become a bounce
 *   cta       book the demo
 *
 * `KeepInvGallery` used to sit between the quote and the CTA. It is hidden, not
 * removed, until we have real deployment photographs; see the note in
 * `components/keepinv/gallery.tsx`.
 */
export default function KeepInvPage() {
  return (
    <>
      {/* SoftwareApplication with a real Offer per package — this is the page
          most likely to earn a price-bearing rich result. */}
      <JsonLd data={keepinvSchema} />
      <JsonLd data={faqPage(keepinvFaqs, "keepinv-faq")} />
      <JsonLd
        data={breadcrumbs([
          { name: "Solutions", path: "/solutions" },
          { name: "Keep Inv", path: "/solutions/keepinv" },
        ])}
      />
      <KeepInvHero />
      <KeepInvVideo />
      <KeepInvFeatures />
      <KeepInvTestimonials />
      <KeepInvPricing />
      <KeepInvFaq />
      {/* No reassurance strip on this page, unlike the Leaseting and Real Estate
          CTAs. Those pages answer price, migration and timeline for the first
          time at the button; here the hero assurances, the pricing band and six
          FAQ answers have already covered all three, and a fourth pass would be
          the repetition the rest of this rewrite removed. */}
      <CtaBand
        title="See Keep Inv on your own counter"
        subtitle="We’ll walk you through the POS, inventory and RFID auditing using your own products."
      />
    </>
  );
}
