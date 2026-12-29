import { leasetingDemo as demo } from "@/content/leaseting";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { LeasetingDemo } from "@/components/leaseting/demo";

/** The Rive floor plan, for the visitor to work through. The promo is in the hero. */
export function LeasetingTryIt() {
  return (
    <section className="border-t border-ruling bg-folio-raised py-16 sm:py-20">
      <Container>
        <SectionHeading align="left" title={demo.title} />
        <LeasetingDemo className="mt-8 lg:mt-10" />
      </Container>
    </section>
  );
}
