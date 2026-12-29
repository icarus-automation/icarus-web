import { processSteps } from "@/content/site";
import { Container } from "@/components/ui/container";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/reveal";
import { processVisuals } from "./process-visuals";

/**
 * Four cards, and each one says its step in a title and a chip. The picture
 * between them does the explaining, so there is no body copy to add back.
 */
export function Process() {
  return (
    <section className="relative overflow-hidden bg-ink py-20 text-white sm:py-28">
      {/* Horizon glow: the sky the figures climb into, blueprint tint kept faint */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-80 bg-[radial-gradient(ellipse_55%_100%_at_50%_0%,rgba(0,157,255,0.14),transparent_70%)]"
      />

      <Container className="relative">
        <Reveal className="text-center">
          <p className="text-xs font-semibold tracking-[0.25em] text-white/70 uppercase">
            How it works
          </p>
          <h2 className="mt-4 font-display text-3xl leading-tight text-balance text-white sm:text-4xl md:text-[2.75rem]">
            Four steps to a{" "}
            <span className="text-blueprint">system that works</span>
          </h2>
        </Reveal>

        <Stagger
          as="ol"
          delay={0.08}
          className="mt-12 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4"
        >
          {processSteps.map((step, index) => {
            const Visual = processVisuals[step.phase];
            return (
              <StaggerItem as="li" key={step.phase} className="group">
                {/* The card lifts and the list item under it does not. If the
                    hovered element moved, its bottom edge would leave the
                    pointer and the card would flicker. */}
                <div className="flex h-full flex-col overflow-hidden rounded-sm border border-white/10 bg-blueprint-pressed/14 transition-[translate,border-color,background-color] duration-200 ease-snap group-hover:border-blueprint/50 group-hover:bg-blueprint-pressed/24 motion-safe:group-hover:-translate-y-1.5">
                  <div className="px-6 pt-6 lg:px-4 lg:pt-5 xl:px-6 xl:pt-6">
                    <p className="flex items-baseline gap-2.5 text-xs font-semibold tracking-[0.25em] text-white/70 uppercase">
                      <span className="font-mono tracking-normal tabular-nums">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      {step.phase}
                    </p>
                    <h3 className="mt-2.5 font-display text-xl leading-tight text-balance text-white lg:text-lg xl:text-xl">
                      {step.title}
                    </h3>
                  </div>

                  <div className="mt-auto py-4">
                    <Visual />
                  </div>

                  <p className="px-6 pb-6 lg:px-4 lg:pb-5 xl:px-6 xl:pb-6">
                    <span className="inline-block rounded-sm border border-white/15 bg-white/8 px-3 py-1.5 text-sm leading-none font-medium text-white">
                      {step.chip}
                    </span>
                  </p>
                </div>
              </StaggerItem>
            );
          })}
        </Stagger>
      </Container>
    </section>
  );
}
