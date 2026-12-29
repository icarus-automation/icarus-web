import { leasetingClosing as closing } from "@/content/leaseting";
import { Container } from "@/components/ui/container";
import { LeasetingCta } from "@/components/leaseting/cta";

/** The launch promo in one line, with the same two buttons as the hero. */
export function LeasetingClosing() {
  return (
    <section className="bg-blueprint-pressed py-14 text-white sm:py-16">
      <Container className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-center lg:gap-16">
        <div>
          <h2 className="font-display text-3xl leading-tight text-balance sm:text-4xl">
            {closing.title}
          </h2>
          <p className="mt-4 max-w-xl text-lg leading-relaxed text-pretty text-white/85">
            {closing.description}
          </p>
        </div>
        <LeasetingCta tone="dark" />
      </Container>
    </section>
  );
}
