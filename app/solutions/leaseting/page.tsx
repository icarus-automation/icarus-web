import type { Metadata } from "next";
import { Check } from "lucide-react";
import { leaseting, leasetingModules, leasetingPoints } from "@/content/leaseting";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { Stagger, StaggerItem } from "@/components/motion/reveal";
import { SolutionDetailHero } from "@/components/solutions/detail-hero";
import { SolutionModuleGrid } from "@/components/solutions/module-grid";
import { LeasetingShowcase } from "@/components/leaseting/showcase";
import { LeasetingKitPreview } from "@/components/leaseting/kit-preview";
import { LeasetingKit } from "@/components/leaseting/kit";
import { CtaBand } from "@/components/home/cta-band";
import { JsonLd } from "@/components/seo/json-ld";
import { breadcrumbs } from "@/lib/schema";
import { pageOpenGraph } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Leaseting: Real-Estate Operations System",
  description:
    "Units, tenants, leases, billing and collections in one system for Philippine property teams. The month-end run in one pass. Book a free demo.",
  alternates: { canonical: "/solutions/leaseting" },
  openGraph: pageOpenGraph({
    title: "Property run on spreadsheets?",
    description: leaseting.oneLiner,
    url: "/solutions/leaseting",
  }),
};

export default function LeasetingPage() {
  return (
    <>
      {/* No SoftwareApplication schema on purpose: the product is still in
          development with no public pricing and no live URL, and Offer-less
          product markup for something unreleased is not worth the risk. */}
      <JsonLd
        data={breadcrumbs([
          { name: "Solutions", path: "/solutions" },
          { name: leaseting.name, path: "/solutions/leaseting" },
        ])}
      />
      {/* The hero's second column is Kit, not the product mark. A mark in a
          4:3 box repeats the h1 beside it; Kit working is the one thing on this
          page a spreadsheet cannot answer, and it belongs in the fold. */}
      <SolutionDetailHero
        name={leaseting.name}
        logo={leaseting.logo}
        logoGround={leaseting.logoGround}
        oneLiner={leaseting.oneLiner}
        description={leaseting.description}
        aside={<LeasetingKitPreview />}
      />

      {/* Bands alternate folio / raised the whole way down: hero, showcase,
          modules, Kit (ink), points, CTA (ink). Changing any one of these
          backgrounds puts two raised bands against each other. */}
      <LeasetingShowcase />

      {/* No subtitle. "The whole property operation, unified" was the eyebrow
          and the heading said a third time, and the hero had already made the
          same claim two bands earlier. */}
      <SolutionModuleGrid
        eyebrow="One system"
        title={
          <>
            Everything under <span className="text-blueprint-deep">one roof</span>
          </>
        }
        items={leasetingModules}
      />

      <LeasetingKit />

      {/* Folio, not raised: the Kit band above it is dark and the CTA below is
          dark, so this is the page's last light beat. Cards go raised, since a
          white card on folio inverts the system's figure/ground. */}
      <section className="border-y border-ruling py-20 sm:py-24">
        <Container>
          {/* No subtitle: "built around how you run, not forced into a template"
              is "Fitted to your operation" with more words, and the three points
              underneath are the actual evidence for it. */}
          <SectionHeading title="Fitted to your operation" />
          <Stagger as="ul" className="mt-12 grid gap-4 sm:grid-cols-3">
            {leasetingPoints.map((point) => (
              <StaggerItem
                as="li"
                key={point}
                className="flex items-start gap-3 rounded-sm border border-ruling bg-folio-raised p-6"
              >
                <span className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-sm bg-blueprint-tint text-blueprint-deep">
                  <Check className="size-4" />
                </span>
                <p className="text-base font-medium text-ink">{point}</p>
              </StaggerItem>
            ))}
          </Stagger>
        </Container>
      </section>

      {/* Deliberately not the same ask as /industries/real-estate ("Bring us one
          building") — a visitor can reach both pages in one session, and the same
          sentence twice reads as a template rather than as an invitation. */}
      <CtaBand
        title="Put your own building in it"
        subtitle="Thirty minutes. We map your units, tenants and leases into it while you watch."
        /* `reassurance` is deliberately NOT the migration/training line used on
           /industries/real-estate: the "Fitted to your operation" band directly
           above already makes that promise, and repeating it two inches lower is
           the padding this rewrite was removing. The bug promise is the
           objection this page leaves unanswered instead. */
        reassurance={[
          "Quoted after the demo, never per unit",
          "Bugs fixed free, no limit on revisions",
          "Live in weeks, not quarters",
        ]}
      />
    </>
  );
}
