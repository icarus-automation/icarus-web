import Image from "next/image";
import { leasetingKit as kit } from "@/content/leaseting";
import { Container } from "@/components/ui/container";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/reveal";

/**
 * Kit gets an ink band, the only one on the page before the CTA. Two reasons,
 * and both are about the art rather than about emphasis: Kit is drawn in pale
 * blue with black linework, which is nearly invisible on folio and reads as
 * lit-from-within on ink; and the kit-hero composite is a light plate, which
 * needs a dark ground to stop being just more page.
 *
 * Hierarchy, reworked 2026-09-08 so the claim lands before any scrolling: the
 * former eyebrow is now the display-size hook (`kit.eyebrow`), the "filing
 * cabinet" line is the supporting headline beneath it, and the lead follows.
 * The hook is not gilt and does not need to be — DESIGN.md's one-gilt-eyebrow
 * budget is untouched because this is a heading, not a kicker.
 *
 * Three proofs, in the order a sceptic asks for them: what it does unprompted,
 * what it does when asked, and what it hands over at the end. One row of three,
 * not a 2x2 of longer cards, so the band is read in one pass.
 *
 * `caution` is quoted from the app's own header rather than paraphrased, and it
 * sits under the image. Leaving it in is deliberate: an assistant that tells you
 * to check its figures is more credible to a property owner than one that does
 * not.
 *
 * Kit stands beside the supporting headline rather than above it, so the
 * character is introduced at reading size instead of arriving as a mascot. The
 * PNG is a 1536x2048 frame in which the figure fills 95% of the height but only
 * 50% of the width, centred, and it is used untouched — so the box is twice as
 * wide as the key inside it. That is why the height looks oversized and the
 * negative margin looks too tight: both are sized off the figure, not the file.
 * If a recapture ever ships tightly cropped, both numbers need revisiting.
 */
export function LeasetingKit() {
  return (
    <section className="bg-ink py-20 text-white sm:py-24">
      <Container>
        <Reveal className="max-w-3xl">
          {/* The hook, promoted from an eyebrow so it is the first thing read:
              the band's whole claim in one line, at display size. */}
          <h2 className="font-display text-4xl leading-[1.1] text-balance sm:text-5xl">
            {kit.eyebrow}
          </h2>
          {/* Kit stands beside the supporting headline and lead, not the hook.
              The figure is nearly 200px of slender key; against headline plus
              lead it is the same height as what it is standing next to. */}
          <div className="mt-6 flex items-start gap-2 sm:gap-4">
            <Image
              src={kit.art.src}
              alt={kit.art.alt}
              width={kit.art.w}
              height={kit.art.h}
              sizes="180px"
              className="-ml-5 h-40 w-auto shrink-0 sm:h-48"
            />
            <div>
              <p className="font-display text-2xl leading-tight text-balance sm:text-3xl">
                {kit.title}{" "}
                <span className="text-blueprint">{kit.accent}</span>
              </p>
              <p className="mt-4 text-lg leading-relaxed text-pretty text-white/70">
                {kit.body}
              </p>
            </div>
          </div>
        </Reveal>

        <Stagger
          as="ul"
          delay={0.1}
          // One row of three, not a 2x2: the proofs are short by design, and a
          // single row keeps the band to one pass of reading. The gap-px over a
          // tinted ground draws hairline rules between cells without three
          // separate borders meeting at the corners.
          className="mt-12 grid gap-px overflow-hidden rounded-sm border border-white/12 bg-white/12 sm:grid-cols-3"
        >
          {kit.abilities.map((ability) => (
            <StaggerItem as="li" key={ability.title} className="bg-ink p-6">
              <h3 className="text-base font-semibold text-white">
                {ability.title}
              </h3>
              <p className="mt-2 text-base leading-relaxed text-pretty text-white/70">
                {ability.description}
              </p>
            </StaggerItem>
          ))}
        </Stagger>

        <Reveal delay={0.15} className="mt-12">
          {/* One composite in place of the old screenshot plus two document
              plates. No white frame: on ink the graphic's own light ground is
              the brightest thing in the band, and a border would only draw a
              line around something already fully separated from its ground. */}
          <Image
            src={kit.hero.src}
            alt={kit.hero.alt}
            width={kit.hero.w}
            height={kit.hero.h}
            quality={90}
            sizes="(min-width: 1152px) 1088px, 92vw"
            className="h-auto w-full rounded-sm"
          />
        </Reveal>

        <Reveal delay={0.1}>
          <p className="mt-6 max-w-3xl text-sm leading-relaxed text-pretty text-white/45 italic">
            “{kit.caution}” The line the app itself puts above every answer.
          </p>
        </Reveal>
      </Container>
    </section>
  );
}
