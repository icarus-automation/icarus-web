"use client";

import { motion, useReducedMotion } from "motion/react";
import { philosophy } from "@/content/site";
import { Container } from "@/components/ui/container";
import { Laurel } from "@/components/greek/laurel";
import { Reveal } from "@/components/motion/reveal";

const EASE = [0.16, 1, 0.3, 1] as const;
const VIEWPORT = { once: true, margin: "-80px" } as const;

/**
 * The philosophy on one fold. A left-aligned statement — laurel kicker, title,
 * and belief in the site's section-heading format — heads the fold; beneath it
 * the reasoning runs down the left in two paragraphs with the legend below,
 * while the proof sits on the right, its top aligned to the first paragraph.
 * Kept on the folio ground so the transparent navbar reads.
 *
 * The chart's x-axis is growth, not time — that is the whole point of the
 * rewrite. Per-seat pricing is drawn as a staircase because that is how it is
 * actually charged: it does not drift upward, it jumps on the day you hire.
 * Our line steps once and holds, and the shaded wedge is what the growth would
 * have cost anywhere else.
 */
export function Manifesto() {
  const reduce = useReducedMotion();

  const draw = (duration: number, delay = 0) =>
    reduce
      ? { initial: { pathLength: 1 } }
      : {
          initial: { pathLength: 0 },
          whileInView: { pathLength: 1 },
          viewport: VIEWPORT,
          transition: { duration, delay, ease: EASE },
        };

  const fade = (delay: number) =>
    reduce
      ? { initial: { opacity: 1 } }
      : {
          initial: { opacity: 0 },
          whileInView: { opacity: 1 },
          viewport: VIEWPORT,
          transition: { duration: 0.6, delay, ease: "easeOut" as const },
        };

  return (
    <section className="marble flex min-h-svh items-center pt-28 pb-16 sm:pt-32 sm:pb-20">
      <Container>
        {/* Left-aligned statement heading in the site's SectionHeading
            typography; the reasoning and proof sit in the grid beneath. */}
        <Reveal className="max-w-2xl">
          <p className="flex items-center gap-3 text-xs font-semibold tracking-[0.25em] text-gilt-deep uppercase">
            <Laurel className="h-8 w-5" />
            {philosophy.kicker}
            <Laurel className="h-8 w-5" flip />
          </p>
          <h1 className="mt-4 font-display text-3xl leading-tight text-balance text-ink sm:text-4xl md:text-[2.75rem]">
            {philosophy.title}
            <span className="text-gilt">.</span>
          </h1>
          <p className="mt-4 text-lg leading-relaxed text-pretty text-ink-mid">
            {philosophy.lead}
          </p>
        </Reveal>

        {/* Reasoning on the left; the proof on the right, its top aligned to
            the first paragraph via items-start rather than centered. */}
        <div className="mt-14 grid items-start gap-12 lg:grid-cols-2 lg:gap-16">
          <div className="min-w-0">
            <Reveal delay={0.18}>
              <p className="max-w-xl text-lg leading-relaxed text-pretty text-justify text-ink-mid">
                {philosophy.body}
              </p>
              <p className="mt-5 max-w-xl text-lg leading-relaxed text-pretty text-justify text-ink-mid">
                {philosophy.contrast}
              </p>
            </Reveal>

            <Reveal delay={0.24}>
              <dl className="mt-9 space-y-6">
                {/* `tone` finally does something: the label takes the colour of
                    the line it names, so the legend and the chart agree. Both
                    read as a legend entry either way — the colour reinforces
                    which line is which, it is not the only thing saying so. */}
                {philosophy.legend.map((item) => (
                  <div key={item.label}>
                    <dt
                      className={
                        item.tone === "brand"
                          ? "text-sm font-semibold text-blueprint-deep"
                          : "text-sm font-semibold text-ink-mid"
                      }
                    >
                      {item.label}
                    </dt>
                    <dd className="text-sm text-ink-mid">{item.note}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          </div>

          {/* The statistics */}
          <Reveal delay={0.2} className="min-w-0">
            <figure className="mx-auto max-w-md rounded-sm border border-ruling bg-folio-raised p-5 sm:p-6 lg:mr-0 lg:ml-auto">
              <svg
                viewBox="0 0 480 320"
                className="block h-auto w-full max-w-full"
                role="img"
                aria-label="A chart of what you pay as the business grows. Per-seat pricing climbs in steps, jumping each time you add a person, a unit, or a property. Our line steps up once and then stays flat however large you get. The shaded wedge between them is what the growth would have cost you on per-seat pricing."
              >
                {/* Grid. The verticals land on the staircase's risers, and 214
                    is left out of the horizontals because our own line is
                    plotted there — a rule under a plotted line reads as a
                    smudge on it. */}
                <g stroke="var(--color-ink)" strokeOpacity="0.06">
                  {[70, 118, 166].map((y) => (
                    <line key={y} x1="52" y1={y} x2="440" y2={y} />
                  ))}
                  {[117, 246, 375].map((x) => (
                    <line key={x} x1={x} y1="44" x2={x} y2="262" />
                  ))}
                </g>

                {/* axes */}
                <g stroke="var(--color-ink)" strokeOpacity="0.16">
                  <line x1="52" y1="44" x2="52" y2="262" />
                  <line x1="52" y1="262" x2="440" y2="262" />
                </g>

                {/* the wedge: what growing costs you on per-seat pricing.
                    Traces the staircase itself rather than a smoothed triangle,
                    so the shaded area is exactly the gap the line describes. */}
                <motion.polygon
                  points="181,214 181,197 246,197 246,164 311,164 311,131 375,131 375,99 440,99 440,66 440,214"
                  fill="var(--color-blueprint-deep)"
                  fillOpacity="0.1"
                  {...fade(reduce ? 0 : 1.1)}
                />

                {/* per seat: a staircase, not a ramp — it jumps on the day you
                    hire, it does not drift up between times. */}
                <motion.polyline
                  points="52,262 117,262 117,229 181,229 181,197 246,197 246,164 311,164 311,131 375,131 375,99 440,99 440,66"
                  fill="none"
                  stroke="var(--color-ink-mid)"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  {...draw(1.5)}
                />

                {/* ours: scoped once, then flat however big you get */}
                <motion.polyline
                  points="52,262 52,214 440,214"
                  fill="none"
                  stroke="var(--color-blueprint-deep)"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  {...draw(1.2, reduce ? 0 : 0.25)}
                />

                {/* endpoint markers + annotations */}
                <motion.g {...fade(reduce ? 0 : 1.35)}>
                  <circle cx="440" cy="66" r="3.5" fill="var(--color-ink-mid)" />
                  <text
                    x="434"
                    y="60"
                    textAnchor="end"
                    className="fill-ink-mid font-sans text-[13px]"
                  >
                    Priced per seat
                  </text>

                  <circle
                    cx="440"
                    cy="214"
                    r="4"
                    fill="var(--color-blueprint-deep)"
                  />
                  <text
                    x="434"
                    y="232"
                    textAnchor="end"
                    className="fill-blueprint-deep font-sans text-[13px] font-semibold"
                  >
                    What we charge
                  </text>

                  <text
                    x="330"
                    y="150"
                    textAnchor="middle"
                    className="fill-ink-mid font-sans text-[12px]"
                  >
                    What growth costs
                  </text>
                </motion.g>

                {/* axis labels */}
                <text
                  x="52"
                  y="34"
                  className="fill-ink-mid font-sans text-[11px] tracking-[0.18em] uppercase"
                >
                  What you pay
                </text>
                <text
                  x="52"
                  y="282"
                  className="fill-ink-mid font-sans text-[11px]"
                >
                  Day one
                </text>
                <text
                  x="440"
                  y="282"
                  textAnchor="end"
                  className="fill-ink-mid font-sans text-[11px]"
                >
                  Ten times bigger
                </text>
              </svg>
            </figure>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
