"use client";

import { motion, useReducedMotion } from "motion/react";
import { processSteps } from "@/content/site";
import { Container } from "@/components/ui/container";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/reveal";
import { ProcessDiagram } from "./process-diagrams";

/**
 * One instrument panel, four phases, and nothing in it that only signals
 * "technical". An earlier pass grew a mono status tag, a step counter, a phase
 * note and three separate cerulean hairlines per cell around the same four
 * sentences; the furniture outnumbered the content six to three and the band
 * stopped speaking the site's own language. What is left is the numeral, the
 * name, the drawing, the headline and the sentence.
 *
 * The ink vocabulary is three values and only three: `white` for headings,
 * `white/70` for everything else that is read, `white/10` for every ruling
 * line. The previous version used sixteen, which is what a scale looks like
 * when each value was picked by eye instead of chosen.
 *
 * The frame carries no fill of its own, so the section's horizon glow reads
 * through the header. Give it `bg-ink` again and the glow is painted out
 * across the whole container, which is how it was lost the first time.
 */
export function Process() {
  const reduceMotion = useReducedMotion();

  return (
    <section className="relative overflow-hidden bg-ink py-20 text-white sm:py-28">
      {/* Horizon glow: the sky the figures climb into, blueprint tint kept faint */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-80 bg-[radial-gradient(ellipse_55%_100%_at_50%_0%,rgba(0,157,255,0.14),transparent_70%)]"
      />

      <Container className="relative">
        <div className="overflow-hidden rounded-sm border border-white/10">
          <Reveal className="grid gap-8 px-6 py-8 sm:px-8 sm:py-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-end lg:gap-12 lg:px-10 lg:py-12">
            <div>
              <p className="text-xs font-semibold tracking-[0.25em] text-white/70 uppercase">
                How it works
              </p>
              <h2 className="mt-4 font-display text-3xl leading-tight text-balance text-white sm:text-4xl md:text-[2.75rem]">
                Four clear steps to a{" "}
                <span className="text-blueprint">system that works</span>
              </h2>
            </div>

            <p className="text-lg leading-relaxed text-pretty text-white/70 lg:border-l lg:border-white/10 lg:pl-10">
              You’ll always know what happens next. We learn what’s slowing you
              down, build around how your team works, get it running, and stay
              with you after launch.
            </p>
          </Reveal>

          {/* The one ruling line that is drawn rather than simply present */}
          <div aria-hidden className="relative h-px bg-white/10">
            <motion.span
              className="absolute inset-y-0 left-0 w-full origin-left bg-gradient-to-r from-blueprint via-blueprint/45 to-transparent"
              initial={reduceMotion ? { opacity: 1 } : { scaleX: 0 }}
              whileInView={reduceMotion ? { opacity: 1 } : { scaleX: 1 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
            />
          </div>

          <Stagger
            as="ol"
            delay={0.08}
            className="grid grid-cols-1 gap-px bg-white/10 sm:grid-cols-2 lg:grid-cols-4"
          >
            {processSteps.map((step, index) => (
              <StaggerItem
                as="li"
                key={step.title}
                className="flex flex-col bg-ink p-6 sm:p-7 lg:p-6"
              >
                {/* Numeral and name on one line: the sequence is the only thing
                    the marginal furniture was ever carrying. Mono is scoped to
                    the figure, and the letterspacing is unset under it so the
                    digits do not drift apart. */}
                <p className="flex items-baseline gap-2.5 text-xs font-semibold tracking-[0.25em] text-white/70 uppercase">
                  <span className="font-mono tabular-nums tracking-normal">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  {step.title}
                </p>

                <div className="mt-6 aspect-3/1 w-full">
                  <ProcessDiagram
                    phase={step.title}
                    reduceMotion={Boolean(reduceMotion)}
                  />
                </div>

                {/* Two lines held in every multi-column layout: "We’re here after
                    launch" fits on one, and without the floor its paragraph starts a
                    line above the other three. `lh` so the floor is the headline’s own
                    leading rather than a pixel guess. */}
                <h3 className="mt-7 font-display text-2xl leading-tight text-balance text-white sm:min-h-[2lh] lg:text-xl">
                  {step.headline}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-pretty text-white/70">
                  {step.description}
                </p>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </Container>
    </section>
  );
}
