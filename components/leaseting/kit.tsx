import Image from "next/image";
import { leasetingKit as kit } from "@/content/leaseting";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/motion/reveal";

/**
 * Kit gets an ink band, the only one on the page before the CTA. Two reasons,
 * and both are about the art rather than about emphasis: Kit is drawn in pale
 * blue with navy linework, which is nearly invisible on folio and reads as
 * lit-from-within on ink; and the Ask Kit capture is a white plate, which needs a
 * dark ground to stop being just more page.
 *
 * No eyebrow. The module grid above already carries this page's one, and
 * DESIGN.md allows a single gilt eyebrow per page, not per section.
 *
 * Kit stands beside the heading rather than above it, so the character is
 * introduced at reading size instead of arriving as a mascot illustration.
 *
 * The PNG is a 1536x2048 frame with the figure occupying roughly the middle
 * third and transparent margin around it, and it is used untouched. That is why
 * the height looks oversized and the gap looks too tight: the file brings its own
 * padding, so the box is sized for the frame while the eye reads the figure. If a
 * recapture ever ships tightly cropped, both numbers here need revisiting.
 */
export function LeasetingKit() {
  return (
    <section className="bg-ink py-20 text-white sm:py-24">
      <Container>
        <div className="grid items-center gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <Reveal>
            <div className="flex items-start gap-1">
              <Image
                src={kit.art.src}
                alt={kit.art.alt}
                width={kit.art.w}
                height={kit.art.h}
                sizes="200px"
                className="-ml-4 h-44 w-auto shrink-0 sm:h-56"
              />
              <h2 className="font-display text-3xl leading-tight text-balance sm:text-4xl">
                {kit.title}{" "}
                <span className="text-blueprint">{kit.accent}</span>
              </h2>
            </div>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-pretty text-white/70">
              {kit.body}
            </p>
          </Reveal>

          <Reveal delay={0.15}>
            {/* No white frame here: on ink the screenshot's own chrome is the
                brightest thing in the band, and a border would only draw a line
                around something already fully separated from its ground. */}
            <Image
              src={kit.shot.src}
              alt={kit.shot.alt}
              width={kit.shot.w}
              height={kit.shot.h}
              sizes="(min-width: 1024px) 600px, 92vw"
              className="h-auto w-full rounded-sm"
            />
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
