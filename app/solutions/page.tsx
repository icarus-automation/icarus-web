import type { Metadata } from "next";
import { SolutionsIndex } from "@/components/solutions/solutions-index";
import { CtaBand } from "@/components/home/cta-band";
import { JsonLd } from "@/components/seo/json-ld";
import { breadcrumbs } from "@/lib/schema";
import { pageOpenGraph } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Solutions: Systems We’ve Built",
  description:
    "Software running in Philippine businesses today. Keep Inv for inventory and POS, Leaseting for property operations, and custom automation, systems and IoT for everything else.",
  alternates: { canonical: "/solutions" },
  openGraph: pageOpenGraph({
    title: "Software already running in Philippine businesses",
    description:
      "Keep Inv for inventory and POS, Leaseting for property operations, and custom builds for everything else.",
    url: "/solutions",
  }),
};

/**
 * The browse-and-decide page. A visitor should be looking at real products, not
 * at an introduction, so the header is deliberately short and everything left
 * of the fold is the grid. Trusted-by and the industries strip live on the home
 * page; repeating them here only pushed the products further down.
 */
export default function SolutionsPage() {
  return (
    <>
      <JsonLd data={breadcrumbs([{ name: "Solutions", path: "/solutions" }])} />
      <SolutionsIndex />
      {/* No reassurance strip here, unlike the vertical and product pages: the
          cards above already state pricing and availability, and repeating them
          under the button is the repetition those pages added the strip to
          avoid needing. */}
      <CtaBand
        title="Which one sounds like your business?"
        subtitle="Thirty minutes, your own business as the example, no obligation."
      />
    </>
  );
}
