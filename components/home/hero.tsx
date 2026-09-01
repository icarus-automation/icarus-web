import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { site } from "@/content/site";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { SunRays } from "@/components/greek/sun-rays";
import { Laurel } from "@/components/greek/laurel";
import { Reveal } from "@/components/motion/reveal";

/**
 * The h1 is the home social card's own headline, split at the same word and
 * accented on the same phrase (`content/og.ts` -> `ogCards.home.lines`). A click
 * from Facebook lands on the exact line it was sold, which is the rule og.ts
 * already states on its `/solutions` entry.
 *
 * One sentence, nothing appended. A second display line has to earn the largest
 * type on the site, and a restatement of the first does not.
 *
 * At lg the band is height-budgeted so it and the client strip below it land
 * inside one screen. See `.hero-figure` in globals.css: the illustration is the
 * element that yields, because it is the only one whose size carries no meaning.
 */
export function Hero() {
  return (
    <section className="marble relative overflow-hidden pt-28 pb-16 sm:pt-36 sm:pb-20 lg:flex lg:min-h-[calc(100svh-15rem)] lg:items-center lg:pt-24 lg:pb-10">
      <Container>
        <div className="grid items-center gap-12 lg:grid-cols-[1.15fr_0.85fr]">
          <div>
            <Reveal>
              <p className="flex items-center gap-2 text-xs font-semibold tracking-[0.25em] text-gilt-deep uppercase">
                <Laurel className="h-8 w-5" />
                Automation · Custom Systems · IoT
                <Laurel className="h-8 w-5" flip />
              </p>
            </Reveal>
            <Reveal delay={0.08}>
              <h1 className="mt-5 font-display text-4xl leading-[1.08] text-balance text-ink sm:text-5xl md:text-6xl">
                Automation that works{" "}
                <span className="text-blueprint-deep">as hard as you do.</span>
              </h1>
            </Reveal>
            <Reveal delay={0.16}>
              {/* The owner's "from digital to intelligent system", written as
                  something a reader feels rather than a category they decode.
                  Going digital is what every other shop sells and what most of
                  this market has already bought once: a screen to type the same
                  work into. The turn is that ours does the work. Two lines, so
                  the band still closes above the fold. */}
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-pretty text-ink-mid">
                Most systems just move your work onto a screen.{" "}
                <span className="text-ink">Ours do the work</span>, at a price a
                Philippine business can actually pay.
              </p>
            </Reveal>
            <Reveal delay={0.24}>
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Button href={site.cta.href} size="lg">
                  {site.cta.label}
                  <ArrowRight className="size-4" />
                </Button>
                {/* Points at the hub, not at one product. "Explore Keep Inv"
                    named a brand a first-time visitor has no reason to know.
                    The label is the /solutions h1, so the second path promises
                    proof and then delivers it. */}
                <Button href="/solutions" variant="secondary" size="lg">
                  See what&apos;s already running
                </Button>
              </div>
              {/* Both clauses are facts published elsewhere (PRODUCT.md: every
                  demo ends with a clear quote and no obligation). It sits under
                  the button, not above it: this is not a reason to want the
                  thing, it is the removal of the reason to hesitate, and that is
                  only read at the moment of clicking. */}
              <p className="mt-4 text-sm text-ink-mid">
                Free consultation. You leave with a clear quote and no obligation.
              </p>
            </Reveal>
          </div>

          <Reveal
            delay={0.2}
            className="hero-figure relative mx-auto w-full max-w-sm"
          >
            <div className="relative aspect-4/5">
              {/* Anchor matches the PNG's own figure bounding box (~47% x, ~50% y),
                  not the frame center, so rays span the full figure top-to-bottom.
                  The glow is the one sanctioned glow in the system (SunRays motif). */}
              <div
                aria-hidden
                className="absolute top-[50%] left-[47%] size-[55%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gilt/15 blur-3xl"
              />
              <SunRays className="absolute top-[50%] left-[47%] size-[115%] -translate-x-1/2 -translate-y-1/2" />
              <Image
                src="/assets/illustrations/hero-icarus-rising.png"
                alt="Icarus illustration, winged figure rising toward the sun"
                fill
                priority
                sizes="(min-width: 1024px) 32vh, 90vw"
                className="object-contain"
              />
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
