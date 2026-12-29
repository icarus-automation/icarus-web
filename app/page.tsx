import type { Metadata } from "next";
import { Hero } from "@/components/home/hero";
import { TrustedBy } from "@/components/home/trusted-by";
import { Services } from "@/components/home/services";
import { UselessBox } from "@/components/home/useless-box";
import { Process } from "@/components/home/process";
import { FeaturedProduct } from "@/components/home/featured-product";
import { Testimonials } from "@/components/home/testimonials";
import { CtaBand } from "@/components/home/cta-band";
import { pageOpenGraph } from "@/lib/seo";

export const metadata: Metadata = {
  // Title falls through to the layout default — this page is the brand landing.
  description:
    "We build n8n automations, custom web systems, IoT, and affordable POS and inventory software for Philippine businesses. Book a free demo.",
  alternates: { canonical: "/" },
  openGraph: pageOpenGraph({
    // The link title Facebook prints in bold under the card. It is written to
    // be read on its own, so it repeats the promise instead of the brand name —
    // the card image already carries the logo.
    title: "Automation that works as hard as you do",
    description:
      "Automation, custom systems, and IoT for Philippine businesses. The system does the work, at a price a Philippine business can pay. Free demo, no obligation.",
    url: "/",
  }),
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <TrustedBy />
      <Services />
      <UselessBox />
      <Process />
      <FeaturedProduct />
      {/* Last band before the CTA: proof sits closest to the ask. Raised, so it
          alternates against the folio teaser above and the ink band below. */}
      <Testimonials />
      <CtaBand />
    </>
  );
}
