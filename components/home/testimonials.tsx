import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import {
  testimonialsHeader,
  trustpilotTestimonials,
} from "@/content/testimonials";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { Stagger, StaggerItem } from "@/components/motion/reveal";

/**
 * The last thing read before the CTA, which is where proof does the most work.
 *
 * No pull-quote glyph and no stars. A gilt quote mark on each card would put two
 * gilt elements in one viewport, and a star rating we drew ourselves is a
 * graphic asserting a score rather than a score anyone can check. The link to
 * the review is the credential, so it is given a real affordance instead of
 * being buried in the caption.
 *
 * The quote leads and the attribution is pushed to the bottom of the card, so
 * two reviews of very different lengths still line their names up.
 */
export function Testimonials() {
  return (
    <section className="border-y border-ruling bg-folio-raised py-20 sm:py-24">
      <Container>
        <SectionHeading
          title={
            <>
              {testimonialsHeader.title}{" "}
              <span className="text-blueprint-deep">
                {testimonialsHeader.accent}
              </span>
            </>
          }
          subtitle={testimonialsHeader.subtitle}
        />

        <Stagger as="ul" delay={0.1} className="mt-14 grid gap-5 lg:grid-cols-2">
          {trustpilotTestimonials.map((item) => (
            <StaggerItem as="li" key={item.name}>
              {/* White on a raised band: the deliberate inversion, so the card
                  reads brighter than the ground it sits on. */}
              <figure className="flex h-full flex-col rounded-sm border border-ruling bg-white p-7 sm:p-8">
                <blockquote className="text-base leading-relaxed text-pretty text-ink-mid">
                  {item.quote}
                </blockquote>

                <figcaption className="mt-auto flex flex-wrap items-center gap-x-4 gap-y-3 border-t border-ruling pt-5">
                  <span className="relative size-12 shrink-0 overflow-hidden rounded-sm border border-ruling bg-white">
                    <Image
                      src={item.avatar}
                      alt={item.avatarAlt}
                      fill
                      sizes="48px"
                      className="object-contain"
                    />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-sm font-semibold text-ink">
                      {item.name}
                    </span>
                    <span className="mt-0.5 block text-xs text-ink-mid">
                      {item.context}
                    </span>
                  </span>

                  {item.source && (
                    <a
                      href={item.source.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${item.source.label}: review by ${item.name}`}
                      className="group ml-auto inline-flex items-center gap-1.5 rounded-sm text-sm font-medium text-blueprint-pressed transition-colors hover:text-blueprint-deep focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blueprint-deep"
                    >
                      {item.source.label}
                      <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </a>
                  )}
                </figcaption>
              </figure>
            </StaggerItem>
          ))}
        </Stagger>
      </Container>
    </section>
  );
}
