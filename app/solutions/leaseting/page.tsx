import type { Metadata } from "next";
import { Check } from "lucide-react";
import { leaseting, leasetingModules, leasetingPoints } from "@/content/leaseting";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { Stagger, StaggerItem } from "@/components/motion/reveal";
import { SolutionDetailHero } from "@/components/solutions/detail-hero";
import { SolutionModuleGrid } from "@/components/solutions/module-grid";
import { LeasetingShowcase } from "@/components/leaseting/showcase";
import { LeasetingKit } from "@/components/leaseting/kit";
import { CtaBand } from "@/components/home/cta-band";
import { JsonLd } from "@/components/seo/json-ld";
import { breadcrumbs } from "@/lib/schema";
import { pageOpenGraph } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Leaseting: Real-Estate Operations System",
  description:
    "One system for Philippine property teams: units, tenants, leases, parking and revenue, unified and fitted to how you run. In development; book an early demo.",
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
      <SolutionDetailHero
        name={leaseting.name}
        logo={leaseting.logo}
        darkLogo
        status={leaseting.status}
        oneLiner={leaseting.oneLiner}
        description={leaseting.description}
      />

      {/* Bands alternate folio / raised the whole way down: hero, showcase,
          modules, Kit (ink), points, CTA (ink). Changing any one of these
          backgrounds puts two raised bands against each other. */}
      <LeasetingShowcase />

      <SolutionModuleGrid
        eyebrow="One system"
        title={
          <>
            Everything under <span className="text-blueprint-deep">one roof</span>
          </>
        }
        subtitle="The whole property operation, unified. No more spreadsheets and scattered apps."
        items={leasetingModules}
      />

      <LeasetingKit />

      {/* Folio, not raised: the Kit band above it is dark and the CTA below is
          dark, so this is the page's last light beat. Cards go raised, since a
          white card on folio inverts the system's figure/ground. */}
      <section className="border-y border-ruling py-20 sm:py-24">
        <Container>
          <SectionHeading
            title="Fitted to your operation"
            subtitle="Leaseting is built around how you run, not forced into a template."
          />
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

      <CtaBand
        title="See Leaseting for your properties"
        subtitle="Book a free demo and we'll map it to your portfolio, tenants, and day-to-day operations."
      />
    </>
  );
}
