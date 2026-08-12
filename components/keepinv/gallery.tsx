import Image from "next/image";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { Stagger, StaggerItem } from "@/components/motion/reveal";

/**
 * PARKED, not deleted. `app/solutions/keepinv/page.tsx` no longer renders this
 * band and will not until the photographs exist.
 *
 * The section's whole claim is "Not mockups. Real businesses running their
 * counters and stockrooms on Keep Inv." Filling it with three copies of the logo
 * made that line false in the one place on the page a reader is being asked to
 * believe something. On a page taking paid traffic that is worse than a missing
 * section.
 *
 * To bring it back: drop real deployment shots in `public/assets/products/`,
 * point `photos` at them, and re-add `<KeepInvGallery />` to the page between
 * the FAQ and the CTA band.
 */

// TODO: replace placeholder photos with real client deployment shots
const photos = [
  {
    src: "/assets/products/keep-inv-mark.png",
    alt: "Keep Inv logo",
    caption: "The POS in daily use at a client's counter",
  },
  {
    src: "/assets/products/keep-inv-mark.png",
    alt: "Keep Inv logo",
    caption: "An RFID audit sweep in the stockroom",
  },
  {
    src: "/assets/products/keep-inv-mark.png",
    alt: "Keep Inv logo",
    caption: "Printers and scanners set up on site",
  },
] as const;

export function KeepInvGallery() {
  return (
    <section className="border-y border-ruling bg-folio-raised py-20 sm:py-24">
      <Container>
        <SectionHeading
          title="Keep Inv, out in the field"
          subtitle="Not mockups. Real businesses running their counters and stockrooms on Keep Inv."
        />
        <Stagger className="mt-12 grid gap-4 lg:grid-cols-[1.6fr_1fr] lg:grid-rows-2">
          {photos.map((photo, i) => (
            <StaggerItem key={photo.caption} className={i === 0 ? "lg:row-span-2" : undefined}>
              <figure className="flex h-full flex-col">
                <div
                  className={
                    i === 0
                      ? "relative aspect-4/3 min-h-0 overflow-hidden rounded-sm border border-ruling lg:aspect-auto lg:flex-1"
                      : "relative aspect-3/2 overflow-hidden rounded-sm border border-ruling"
                  }
                >
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    fill
                    sizes={
                      i === 0
                        ? "(min-width: 1024px) 60vw, 90vw"
                        : "(min-width: 1024px) 35vw, 90vw"
                    }
                    className="object-cover"
                  />
                </div>
                <figcaption className="mt-2 text-sm text-ink-mid">
                  {photo.caption}
                </figcaption>
              </figure>
            </StaggerItem>
          ))}
        </Stagger>
      </Container>
    </section>
  );
}
