"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import EmblaCarousel, { type EmblaCarouselType } from "embla-carousel";
import { useReducedMotion } from "motion/react";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import { leasetingShots } from "@/content/leaseting";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/motion/reveal";
import { cn } from "@/lib/utils";

/** Long enough to actually read the note under a screen before it moves. */
const AUTOPLAY_MS = 7000;

const control =
  "flex size-9 items-center justify-center rounded-sm border border-ruling bg-white text-ink transition-colors hover:border-ink/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blueprint-deep";

/**
 * The screenshots, and the only band on this page that shows the product rather
 * than describing it. It sits directly under the hero because a reader deciding
 * whether an unlaunched system is real will not wait through a feature grid to
 * find out.
 *
 * A carousel rather than a stack, for one reason: each capture has to keep the
 * full container width — that is what fixed the "looks pixelated" complaint, and
 * a 1920px window squeezed into half a column is illegible — but four of those
 * stacked cost about three screens of scroll before the reader reached anything
 * else. One at a time keeps the width and spends one screen.
 *
 * Deliberately NOT the peeking-neighbours carousel it was modelled on. That
 * design showed phone mockups, which are narrow enough to give away 15% of the
 * width for free; a 16:9 desktop capture cannot, and shrinking the active slide
 * to reveal its neighbours would undo the whole point of the band.
 *
 * The affordance comes from the named rail instead, which is better than dots
 * for four items that have names: it says what is in the carousel before you
 * page through it, and doubles as the navigation. The active tab's underline
 * doubles again as the autoplay timer — one element carrying position, progress
 * and the pause state.
 *
 * `embla-carousel` (the vanilla core, already a dependency) drives it, so drag
 * and touch work without a React wrapper package. Autoplay is a plain interval
 * rather than the autoplay plugin: it has to answer to hover, focus, drag, tab
 * visibility, reduced motion and an explicit pause button, and threading all six
 * through a plugin is more code than the interval.
 */
export function LeasetingShowcase() {
  const { heading, chapters } = leasetingShots;
  const count = chapters.length;

  const viewportRef = useRef<HTMLDivElement>(null);
  const railRef = useRef<HTMLDivElement>(null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const [embla, setEmbla] = useState<EmblaCarouselType | null>(null);
  const [selected, setSelected] = useState(0);
  /** The pause button. Sticky: once a reader stops it, it stays stopped. */
  const [paused, setPaused] = useState(false);
  /** Hover, focus, drag, hidden tab. Transient — it resumes on its own. */
  const [held, setHeld] = useState(false);
  const reduceMotion = useReducedMotion();

  // Only the current slide and its two neighbours mount an <Image>. Every box
  // is reserved at the capture's own aspect ratio either way, so nothing shifts
  // — this is about not making a mid-range Android download four full-width
  // screenshots to read the first one. Neighbours are kept warm, so advancing
  // never lands on an empty frame.
  const [loaded, setLoaded] = useState(() => [0, 1 % count]);

  useEffect(() => {
    if (!viewportRef.current) return;
    const api = EmblaCarousel(viewportRef.current, {
      loop: true,
      align: "start",
      duration: 26,
    });

    const onSelect = () => {
      const i = api.selectedScrollSnap();
      setSelected(i);
      setLoaded((prev) =>
        Array.from(
          new Set([...prev, i, (i + 1) % count, (i - 1 + count) % count]),
        ),
      );
    };

    api.on("select", onSelect);
    api.on("reInit", onSelect);
    // A drag is an interaction; the timer must not fire out from under it.
    api.on("pointerDown", () => setHeld(true));
    api.on("pointerUp", () => setHeld(false));
    onSelect();
    setEmbla(api);
    return () => api.destroy();
  }, [count]);

  // A hidden tab still runs intervals (throttled), which on return can flush a
  // burst of queued advances and skip several slides at once.
  useEffect(() => {
    const onVisibility = () => setHeld(document.visibilityState === "hidden");
    document.addEventListener("visibilitychange", onVisibility);
    return () => document.removeEventListener("visibilitychange", onVisibility);
  }, []);

  const running = Boolean(embla) && !paused && !held && !reduceMotion;

  // `selected` in the deps is load-bearing: it restarts the countdown whenever
  // the slide changes, so a manual jump gets a full interval rather than
  // whatever was left of the previous one.
  useEffect(() => {
    if (!running || !embla) return;
    const id = setInterval(() => embla.scrollNext(), AUTOPLAY_MS);
    return () => clearInterval(id);
  }, [running, embla, selected]);

  const scrollTo = useCallback(
    (i: number) => embla?.scrollTo(i),
    [embla],
  );

  // The rail is one line at every width, so on a phone it scrolls sideways —
  // which means autoplay can otherwise move the marker to a tab nobody can see.
  // scrollLeft is set by hand rather than with scrollIntoView(), which walks up
  // and scrolls ancestors too: here that would drag the whole page.
  useEffect(() => {
    const rail = railRef.current;
    const tab = tabRefs.current[selected];
    if (!rail || !tab) return;
    if (rail.scrollWidth <= rail.clientWidth) return;

    const left = tab.offsetLeft;
    const right = left + tab.offsetWidth;
    // A tab's own right padding is the gap to its neighbour, so aligning to the
    // raw edges leaves the marker flush against the viewport. 24px of lead-in
    // keeps the previous tab's tail visible, which is what says "there is more".
    const lead = 24;
    if (left - lead < rail.scrollLeft) {
      rail.scrollTo({
        left: Math.max(0, left - lead),
        behavior: reduceMotion ? "auto" : "smooth",
      });
    } else if (right + lead > rail.scrollLeft + rail.clientWidth) {
      rail.scrollTo({
        left: right + lead - rail.clientWidth,
        behavior: reduceMotion ? "auto" : "smooth",
      });
    }
  }, [selected, reduceMotion]);

  return (
    <section className="border-y border-ruling bg-folio-raised py-20 sm:py-24">
      <Container>
        <SectionHeading
          align="left"
          title={
            <>
              {heading.title}{" "}
              <span className="text-blueprint-deep">{heading.accent}</span>
            </>
          }
          subtitle={heading.subtitle}
        />

        <Reveal className="mt-12">
          {/* Hovering or tabbing into the band means the reader is working with
              it. Nothing should move under them until they leave. */}
          <div
            role="group"
            aria-roledescription="carousel"
            aria-label="Screens from the Leaseting build"
            onMouseEnter={() => setHeld(true)}
            onMouseLeave={() => setHeld(false)}
            onFocusCapture={() => setHeld(true)}
            onBlurCapture={() => setHeld(false)}
          >
            {/* The rail. Each tab carries its own rule, and the spacing between
                them is padding rather than a gap, so the rules meet and read as
                one ruled strip rather than four separate underlines.

                One line at every width. Four labelled tabs need about 370px and
                a 390px phone offers 342 inside the container, so they used to
                wrap to a second row — which read as two strips rather than one
                set. It scrolls sideways instead: inert on desktop, where the
                four fit inside 1088px with room to spare. `.rail` hides the
                scrollbar, because the site's own 8px bar under a row of tabs is
                worse than no affordance at all — the marker moving with autoplay
                is the affordance.

                `pb-0.5` is load-bearing, not spacing. A scroll container clips
                to its padding box on BOTH axes — `overflow-x: auto` forces
                `overflow-y` to `auto` too — so the active tab's progress bar,
                which sits at `-bottom-px` to overlay the rule, was being cut off
                the moment this stopped being a plain flex row. The 2px gives it
                somewhere to live. */}
            <div ref={railRef} className="rail flex flex-nowrap overflow-x-auto pb-0.5">
              {chapters.map((chapter, i) => (
                <button
                  key={chapter.src}
                  ref={(node) => {
                    tabRefs.current[i] = node;
                  }}
                  type="button"
                  onClick={() => scrollTo(i)}
                  aria-current={i === selected ? "true" : undefined}
                  className={cn(
                    "relative shrink-0 border-b border-ruling pt-1 pr-6 pb-3 text-left text-sm whitespace-nowrap transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blueprint-deep",
                    i === selected
                      ? "text-ink"
                      : "text-ink-mid hover:text-ink",
                  )}
                >
                  <span
                    aria-hidden
                    className="mr-2 font-display text-ink-mid/45"
                  >
                    {chapter.numeral}
                  </span>
                  {chapter.tab}
                  {i === selected && (
                    // Position, progress and pause state in one element. CSS
                    // animation rather than a motion value because freezing it
                    // is one property; `key` restarts it on every change.
                    <span
                      key={selected}
                      aria-hidden
                      className="absolute inset-x-0 -bottom-px h-0.5 origin-left animate-[carousel-progress_7000ms_linear_forwards] bg-blueprint-deep"
                      style={{ animationPlayState: running ? "running" : "paused" }}
                    />
                  )}
                </button>
              ))}
            </div>

            <div ref={viewportRef} className="mt-8 overflow-hidden">
              <div className="flex">
                {chapters.map((chapter, i) => (
                  <div
                    key={chapter.src}
                    className="min-w-0 flex-[0_0_100%]"
                    role="group"
                    aria-roledescription="slide"
                    aria-label={`${i + 1} of ${count}: ${chapter.tab}`}
                    // Offscreen slides are still in the tab order otherwise,
                    // which sends a keyboard reader into a screenshot they
                    // cannot see.
                    aria-hidden={i !== selected}
                    inert={i !== selected}
                  >
                    <figure>
                      {/* Reserved so a shorter note on one slide does not make
                          the image jump as the carousel moves. Two lines at the
                          container measure is the working maximum. */}
                      <figcaption className="min-h-[7rem] sm:min-h-[6.5rem]">
                        <h3 className="font-display text-xl leading-tight text-balance text-ink sm:text-2xl">
                          {chapter.title}
                        </h3>
                        <p className="mt-2 max-w-3xl text-base leading-relaxed text-pretty text-ink-mid">
                          {chapter.note}
                        </p>
                      </figcaption>

                      <div
                        className="relative overflow-hidden rounded-sm border border-ruling bg-white"
                        style={{ aspectRatio: `${chapter.w} / ${chapter.h}` }}
                      >
                        {loaded.includes(i) && (
                          <Image
                            src={chapter.src}
                            alt={chapter.alt}
                            fill
                            // Next re-encodes to WebP at 75 by default, which is
                            // tuned for photographs and smears 1px UI strokes.
                            // Any value used here must be in next.config.ts.
                            quality={90}
                            sizes="(min-width: 1152px) 1088px, 92vw"
                            className="object-cover"
                          />
                        )}
                      </div>
                    </figure>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-5 flex items-center justify-between gap-4">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  className={control}
                  onClick={() => embla?.scrollPrev()}
                  aria-label="Previous screen"
                >
                  <ChevronLeft className="size-4" />
                </button>
                <button
                  type="button"
                  className={control}
                  onClick={() => embla?.scrollNext()}
                  aria-label="Next screen"
                >
                  <ChevronRight className="size-4" />
                </button>
                <p className="ml-1 text-sm text-ink-mid">
                  <span className="font-mono">{selected + 1}</span>
                  <span className="mx-1.5">of</span>
                  <span className="font-mono">{count}</span>
                </p>
              </div>

              {/* Hidden when reduced motion is on: there is no autoplay to
                  pause, so the control would toggle nothing. */}
              {!reduceMotion && (
                <button
                  type="button"
                  onClick={() => setPaused((value) => !value)}
                  aria-pressed={paused}
                  className="inline-flex items-center gap-2 rounded-sm px-1 py-1 text-sm text-ink-mid transition-colors hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blueprint-deep"
                >
                  {paused ? (
                    <Play className="size-3.5" />
                  ) : (
                    <Pause className="size-3.5" />
                  )}
                  {paused ? "Play" : "Pause"}
                </button>
              )}
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
