import type { Metadata } from "next";
import { realEstate } from "@/content/industries";
import { IndustryHero } from "@/components/industries/hero";
import { IndustryPains } from "@/components/industries/pains";
import { IndustryWhatWeBuild } from "@/components/industries/what-we-build";
import { IndustryIntelligence } from "@/components/industries/intelligence";
import { IndustryProof } from "@/components/industries/proof";
import { CtaBand } from "@/components/home/cta-band";
import { JsonLd } from "@/components/seo/json-ld";
import { breadcrumbs } from "@/lib/schema";
import { pageOpenGraph } from "@/lib/seo";

const { page } = realEstate;

export const metadata: Metadata = {
  title: "Property Management System for Philippine Real Estate",
  description:
    "Units, tenants, leases, billing and collections in one system for Philippine property teams. Month-end billing in one pass, not a week. Book a free demo.",
  alternates: { canonical: realEstate.href },
  openGraph: pageOpenGraph({
    title: "Every unit, tenant and payment in one system",
    description:
      "Units, tenants, leases, billing and collections for Philippine property teams.",
    url: realEstate.href,
  }),
};

export default function RealEstateIndustryPage() {
  return (
    <>
      {/* Home > Real Estate, with no middle crumb: there is no /industries hub
          page at one vertical, and a breadcrumb that resolves to a 404 is worse
          than a shallow trail. Add the crumb when the hub exists. */}
      <JsonLd
        data={breadcrumbs([{ name: realEstate.name, path: realEstate.href }])}
      />

      <IndustryHero page={page} />
      <IndustryPains pains={page.pains} />
      <IndustryWhatWeBuild build={page.build} />
      {/* Ink, between two light bands. The proof strip below keeps it off the
          CTA band, which is the page's other dark ground. */}
      <IndustryIntelligence intelligence={page.intelligence} />
      <IndustryProof proof={page.proof} clients={realEstate.clients} />
      <CtaBand
        title={page.cta.title}
        subtitle={page.cta.subtitle}
        reassurance={page.cta.reassurance}
      />
    </>
  );
}
