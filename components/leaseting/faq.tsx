import { leasetingFaqs } from "@/content/leaseting";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { FaqAccordion } from "@/components/faq/accordion";

export function LeasetingFaq() {
  return (
    <section className="py-16 sm:py-24">
      <Container className="max-w-4xl">
        <SectionHeading
          title="Before you message us"
          subtitle="The ones that come up first, answered here."
        />
        <div className="mt-10">
          <FaqAccordion items={leasetingFaqs} />
        </div>
      </Container>
    </section>
  );
}
