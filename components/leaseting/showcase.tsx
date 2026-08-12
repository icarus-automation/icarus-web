import Image from "next/image";
import { leasetingShots } from "@/content/leaseting";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/reveal";

const frame =
  "overflow-hidden rounded-sm border border-ruling bg-white";

/**
 * The screenshots, and the only band on this page that shows the product rather
 * than describing it. It sits directly under the hero because a reader deciding
 * whether an unlaunched system is real will not wait through a feature grid to
 * find out.
 *
 * One lead image at full container width and two beneath it, not three equal
 * thumbnails. The dashboard is the only one that answers "what do I look at every
 * day", so it gets the width; the other two are evidence that the rest exists.
 *
 * White frames on a raised band: the same inversion the card system uses, and
 * here it also matters that the frame matches the screenshots' own white chrome,
 * so the border reads as the edge of the app rather than a mat around a picture.
 *
 * The captures are shown whole, sidebar and all. They are placeholders due for
 * replacement, so trimming them is work done twice, and the frame is doing the
 * job a crop would have.
 */
export function LeasetingShowcase() {
  const { heading, lead, supporting } = leasetingShots;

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

        <Reveal delay={0.1} className="mt-12">
          <figure>
            <div className={frame}>
              <Image
                src={lead.src}
                alt={lead.alt}
                width={lead.w}
                height={lead.h}
                sizes="(min-width: 1152px) 1088px, 92vw"
                className="h-auto w-full"
              />
            </div>
            <figcaption className="mt-3 max-w-2xl text-sm leading-relaxed text-pretty text-ink-mid">
              {lead.caption}
            </figcaption>
          </figure>
        </Reveal>

        <Stagger as="ul" delay={0.15} className="mt-10 grid gap-6 lg:grid-cols-2">
          {supporting.map((shot) => (
            <StaggerItem as="li" key={shot.src}>
              <figure>
                <div className={frame}>
                  <Image
                    src={shot.src}
                    alt={shot.alt}
                    width={shot.w}
                    height={shot.h}
                    sizes="(min-width: 1024px) 532px, 92vw"
                    className="h-auto w-full"
                  />
                </div>
                <figcaption className="mt-3 text-sm leading-relaxed text-pretty text-ink-mid">
                  {shot.caption}
                </figcaption>
              </figure>
            </StaggerItem>
          ))}
        </Stagger>
      </Container>
    </section>
  );
}
