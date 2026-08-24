import Image from "next/image";
import { leasetingKit as kit } from "@/content/leaseting";
import { Container } from "@/components/ui/container";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/reveal";
import { cn } from "@/lib/utils";

/**
 * Kit gets an ink band, the only one on the page before the CTA. Two reasons,
 * and both are about the art rather than about emphasis: Kit is drawn in pale
 * blue with black linework, which is nearly invisible on folio and reads as
 * lit-from-within on ink; and the Ask Kit capture is a white plate, which needs
 * a dark ground to stop being just more page.
 *
 * The eyebrow is not gilt. DESIGN.md allows one gilt eyebrow per page and the
 * module grid above already spent it, so this one is Blueprint — explicitly
 * sanctioned on ink grounds (6.01:1) and the right register for a positioning
 * line rather than a seal.
 *
 * Three beats, in the order a sceptic asks for them: what it does unprompted,
 * what it does when asked, and what it hands over at the end. The last one is
 * the band's real argument — a chat box is a demo, a letterheaded PDF with a
 * signature block is a Tuesday afternoon somebody gets back.
 *
 * `caution` is quoted from the app's own header rather than paraphrased. Leaving
 * it in is deliberate: an assistant that tells you to check its figures is more
 * credible to a property owner than one that does not.
 *
 * Kit stands beside the heading rather than above it, so the character is
 * introduced at reading size instead of arriving as a mascot illustration. The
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
          <p className="text-xs font-semibold tracking-[0.25em] text-blueprint uppercase">
            {kit.eyebrow}
          </p>
          {/* Kit stands beside the whole statement, not beside the heading
              alone. The figure is nearly 200px of slender key; hung off two
              lines of display type it dictated the height of the row and pushed
              the paragraph half a screen down. Against heading plus body it is
              the same height as what it is standing next to. */}
          <div className="mt-5 flex items-start gap-2 sm:gap-4">
            <Image
              src={kit.art.src}
              alt={kit.art.alt}
              width={kit.art.w}
              height={kit.art.h}
              sizes="180px"
              className="-ml-5 h-40 w-auto shrink-0 sm:h-48"
            />
            <div>
              <h2 className="font-display text-3xl leading-tight text-balance sm:text-4xl">
                {kit.title}{" "}
                <span className="text-blueprint">{kit.accent}</span>
              </h2>
              <p className="mt-5 text-lg leading-relaxed text-pretty text-white/70">
                {kit.body}
              </p>
            </div>
          </div>
        </Reveal>

        <Stagger
          as="ul"
          delay={0.1}
          // Two by two, not four across: at the container measure four columns
          // leave 250px each, and these claims need room to be specific. The
          // gap-px over a tinted ground draws hairline rules between cells
          // without four separate borders meeting at the corners.
          className="mt-12 grid gap-px overflow-hidden rounded-sm border border-white/12 bg-white/12 sm:grid-cols-2"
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
          <figure>
            {/* No white frame here: on ink the screenshot's own chrome is the
                brightest thing in the band, and a border would only draw a line
                around something already fully separated from its ground. */}
            <Image
              src={kit.shot.src}
              alt={kit.shot.alt}
              width={kit.shot.w}
              height={kit.shot.h}
              quality={90}
              sizes="(min-width: 1152px) 1088px, 92vw"
              className="h-auto w-full rounded-sm"
            />
            <figcaption className="mt-3 max-w-2xl text-sm leading-relaxed text-pretty text-white/60">
              {kit.shot.caption}
            </figcaption>
          </figure>
        </Reveal>

        {/* The output. These are not here to be read line by line — they are
            here so a reader believes a finished, letterheaded file comes out the
            other end of a sentence. `items-start` lets each keep its own shape:
            a portrait page beside a landscape sheet, laid on a desk rather than
            trimmed to match.

            `crop` is the one exception to showing a plate whole, and it only
            ever removes trailing whitespace: the notice is a full A4 page whose
            printed content stops just past halfway, and rendering the empty
            remainder hung 250px of white under the row for no reason. Nothing
            printed is cut, and the ratio is set so a margin of blank page still
            shows below the last line — the crop has to read as a page, not as a
            truncated image. A capture whose content runs to its own edge must
            not set it. */}
        <Stagger
          as="ul"
          delay={0.1}
          className="mt-10 grid items-start gap-6 lg:grid-cols-[0.55fr_1fr]"
        >
          {kit.artifacts.map((artifact) => (
            <StaggerItem as="li" key={artifact.src}>
              <figure>
                <div
                  className={cn(
                    "overflow-hidden rounded-sm border border-white/12 bg-white",
                    artifact.crop && "aspect-[6/5]",
                  )}
                >
                  <Image
                    src={artifact.src}
                    alt={artifact.alt}
                    width={artifact.w}
                    height={artifact.h}
                    quality={90}
                    sizes="(min-width: 1024px) 640px, 92vw"
                    className={
                      artifact.crop
                        ? "size-full object-cover object-top"
                        : "h-auto w-full"
                    }
                  />
                </div>
                <figcaption className="mt-3 flex items-start gap-3 text-sm leading-relaxed text-pretty text-white/60">
                  <span className="shrink-0 rounded-sm border border-white/20 px-1.5 font-mono text-xs tracking-wide text-white/70">
                    {artifact.kind}
                  </span>
                  {artifact.caption}
                </figcaption>
              </figure>
            </StaggerItem>
          ))}
        </Stagger>

        <Reveal delay={0.1}>
          <p className="mt-10 max-w-3xl border-t border-white/12 pt-6 text-sm leading-relaxed text-pretty text-white/60">
            {/* Labelled, not implied. The ID-reading step is not shippable yet
                and the label is the only thing keeping this sentence honest. */}
            <span className="mr-3 inline-flex items-center gap-2 align-middle text-xs font-semibold tracking-[0.2em] text-white/45 uppercase">
              <span aria-hidden className="size-1.5 rounded-sm bg-white/30" />
              {kit.next.status}
            </span>
            {kit.next.text}
          </p>
        </Reveal>

        <Reveal delay={0.1}>
          <p className="mt-6 max-w-3xl text-sm leading-relaxed text-pretty text-white/45 italic">
            “{kit.caution}” — the line the app itself puts above every answer.
          </p>
        </Reveal>
      </Container>
    </section>
  );
}
