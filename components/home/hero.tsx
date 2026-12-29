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
 * At lg the band is one screen less 13rem, so the client logos below it still land
 * on the first screen. Any less and they stay hidden on load: they fade in once
 * they are 80px inside the window. The illustration takes all the height that
 * leaves under the navbar. It is a tall, narrow figure, so height is what limits
 * it, never the width of its column.
 */
export function Hero() {
  return (
    <section className="marble relative overflow-hidden pt-28 pb-16 sm:pt-36 sm:pb-20 lg:flex lg:min-h-[calc(100svh-13rem)] lg:pt-24 lg:pb-10">
      <Container className="lg:grid">
        <div className="grid items-center gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:gap-12">
          <div>
            <p className="flex items-center gap-2 text-xs font-semibold tracking-[0.25em] text-gilt-deep uppercase">
              <Laurel className="h-8 w-5" />
              Automation · Custom Systems · IoT
              <Laurel className="h-8 w-5" flip />
            </p>
            <h1 className="mt-5 font-display text-4xl leading-[1.08] text-balance text-ink sm:text-5xl md:text-6xl">
              Automation that works{" "}
              <span className="text-blueprint-deep">as hard as you do.</span>
            </h1>
            {/* The owner's "from digital to intelligent system", written as
                something a reader feels rather than a category they decode.
                Going digital is what every other shop sells and what most of
                this market has already bought once: a screen to type the same
                work into. The turn is that ours does the work. Two lines, so
                the band still closes above the fold. */}
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-pretty text-ink-mid">
              Most systems move your work onto a screen.{" "}
              <span className="text-ink">Ours do the work</span>, at a price a
              Philippine business can pay.
            </p>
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
            {/* Both clauses are facts: every
                demo ends with a clear quote and no obligation. It sits under
                the button, not above it: this is not a reason to want the
                thing, it is the removal of the reason to hesitate, and that is
                only read at the moment of clicking. */}
            <p className="mt-4 text-sm text-ink-mid">
              You leave with a clear quote and no obligation.
            </p>
          </div>

          {/* At lg the art is out of flow, so it fills the row and never sets its
              height. The negative margin lets it use the band's own padding. */}
          <Reveal delay={0.2} className="relative lg:-my-8 lg:self-stretch">
            {/* The PNG's own shape. The cap keeps the rays off the copy on a tall
                monitor. */}
            <div className="relative mx-auto aspect-9/16 w-[78vw] max-w-80 lg:absolute lg:top-1/2 lg:left-1/2 lg:h-full lg:max-h-[40rem] lg:w-auto lg:max-w-none lg:-translate-1/2">
              {/* Anchor matches the PNG's own figure bounding box (~45% x, ~50% y),
                  not the frame center, so rays span the full figure top-to-bottom.
                  The glow is the one sanctioned glow in the system (SunRays motif). */}
              <div
                aria-hidden
                className="absolute top-1/2 left-[45%] aspect-square h-[44%] -translate-1/2 rounded-full bg-gilt/15 blur-3xl"
              />
              <SunRays className="animate-rays absolute top-1/2 left-[45%] aspect-square h-[92%] max-w-none -translate-1/2" />
              <Image
                src="/assets/illustrations/hero-icarus-rising.png"
                alt="Icarus illustration, winged figure rising toward the sun"
                fill
                priority
                // Dithered art: the default 75 smears its single-pixel dots.
                quality={90}
                sizes="(min-width: 1024px) 40vh, (min-width: 411px) 320px, 78vw"
                className="object-contain"
              />
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
