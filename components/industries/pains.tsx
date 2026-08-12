import type { LiveIndustry } from "@/content/industries";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { Stagger, StaggerItem } from "@/components/motion/reveal";

/**
 * The "this is you" band. Symptoms only — no product is named until the next
 * section, because a visitor who has not yet recognised the problem has no
 * reason to read a feature.
 *
 * Deliberately not the icon-chip card grid that SolutionModuleGrid renders:
 * that treatment means "capability" everywhere else on the site, and dressing
 * problems in it makes them read as things we sell. A ruled list with a
 * numeral in the margin is the working-document form, and it keeps problem and
 * solution visually distinct one band apart.
 */
export function IndustryPains({ pains }: { pains: LiveIndustry["page"]["pains"] }) {
  return (
    <section className="border-y border-ruling bg-folio-raised py-20 sm:py-24">
      <Container>
        <SectionHeading
          align="left"
          eyebrow={pains.eyebrow}
          title={
            <>
              {pains.title}{" "}
              <span className="text-blueprint-deep">{pains.accent}</span>
            </>
          }
          subtitle={pains.subtitle}
        />

        {/* One container with divide-y, not four cards: these are clauses on a
            single list, and four separate cards would imply four separate
            severities. */}
        <Stagger
          as="ul"
          delay={0.1}
          className="mt-12 divide-y divide-ruling overflow-hidden rounded-sm border border-ruling bg-white"
        >
          {pains.items.map((item) => (
            <StaggerItem
              as="li"
              key={item.title}
              className="flex gap-5 p-6 sm:gap-8 sm:p-7"
            >
              <span
                aria-hidden
                className="w-6 shrink-0 pt-0.5 font-display text-lg leading-none text-ink-mid/45"
              >
                {item.numeral}
              </span>
              <div className="min-w-0">
                <h3 className="font-display text-xl leading-tight text-ink">
                  {item.title}
                </h3>
                <p className="mt-2 max-w-2xl text-base leading-relaxed text-pretty text-ink-mid">
                  {item.description}
                </p>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </Container>
    </section>
  );
}
