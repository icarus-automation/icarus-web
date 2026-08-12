import { Workflow, Globe, Cpu } from "lucide-react";
import { services } from "@/content/site";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { Stagger, StaggerItem } from "@/components/motion/reveal";
import { ServiceCardArt } from "./service-card";

const icons = {
  workflow: Workflow,
  globe: Globe,
  cpu: Cpu,
} as const;

/**
 * Three columns at lg, stacked below it — no two-column step. The winged-Icarus
 * engraving is cut into vertical thirds (`services-plate-1…3`), one per card, so
 * the figure only reassembles when all three sit in a single row. A 2-column
 * band would leave the third slice stranded beside an empty cell with the figure
 * visibly broken across the wrap, which is worse than a taller stack.
 */
export function Services() {
  return (
    <section className="py-20 sm:py-24" id="services">
      <Container>
        <SectionHeading
          title={
            <>
              Three ways we help you{" "}
              <span className="text-blueprint-deep">rise</span>
            </>
          }
          subtitle="The repetitive work off your team, your scattered tools into one system, and the machines on your floor reporting for themselves."
        />
        <Stagger as="ul" className="mt-12 grid gap-2 lg:grid-cols-3">
          {services.map((service) => {
            const Icon = icons[service.icon as keyof typeof icons];
            return (
              <StaggerItem
                as="li"
                key={service.title}
                className="relative isolate flex min-h-[20rem] flex-col overflow-hidden lg:min-h-[23rem]"
              >
                <ServiceCardArt image={`/assets/illustrations/${service.plate}`} alt="">
                  <div className="flex items-center gap-2.5 text-ink-mid">
                    <Icon className="size-4" strokeWidth={1.75} />
                    <span className="text-xs font-semibold tracking-[0.25em] uppercase">
                      {service.kicker}
                    </span>
                  </div>
                  <h3 className="mt-3.5 font-display text-2xl leading-[1.12] text-blueprint-deep">
                    {service.title}
                  </h3>
                  <p className="mt-3 max-w-md text-sm leading-relaxed text-ink-mid">
                    {service.description}
                  </p>
                  <ul className="mt-auto flex flex-wrap gap-x-4 gap-y-1.5 pt-6">
                    {service.points.map((point) => (
                      <li
                        key={point}
                        className="flex items-center gap-1.5 text-xs text-ink-mid"
                      >
                        <span className="size-1 rounded-full bg-blueprint-deep/50" />
                        {point}
                      </li>
                    ))}
                  </ul>
                </ServiceCardArt>
              </StaggerItem>
            );
          })}
        </Stagger>
      </Container>
    </section>
  );
}
