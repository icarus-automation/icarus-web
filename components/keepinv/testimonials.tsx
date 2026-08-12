import Image from "next/image";
import { keepInvTestimonial as t } from "@/content/testimonials";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/motion/reveal";

/**
 * The first real Keep Inv testimonial, and the figure that came with it.
 *
 * Two panels of one card rather than a quote with a caption. The number is not
 * decoration under the words: what Irene paid to put two branches on a POS is
 * the argument this whole page makes, and it is the only place on the site where
 * that argument carries a real name and a real receipt. Splitting the card gives
 * the figure the same weight as the quote instead of a third of it.
 *
 * The divider runs horizontally when the panels stack and vertically when they
 * sit side by side, which is the Ruling Line Rule doing exactly its job: it
 * separates the claim from what backs it.
 *
 * The peso figure is Geist Mono. The display face has no peso glyph, so a
 * `font-display` treatment here would silently fall back mid-number.
 *
 * It sits directly above the pricing band, which is the only place it belongs
 * on a page taking cold traffic: the reader meets a real name and a real receipt
 * in the moment before they are asked what it costs.
 */
export function KeepInvTestimonials() {
  return (
    <section className="border-y border-ruling bg-folio-raised py-20 sm:py-24">
      <Container>
        <SectionHeading title="What our clients say" />

        <Reveal delay={0.1} className="mx-auto mt-12 max-w-4xl">
          {/* White on a raised band, the system's standard inversion. */}
          <figure className="grid rounded-sm border border-ruling bg-white sm:grid-cols-[1.35fr_1fr]">
            <div className="p-7 sm:p-9">
              <blockquote className="text-lg leading-relaxed text-pretty text-ink">
                {t.quote}
              </blockquote>

              <figcaption className="mt-7 flex items-center gap-4 border-t border-ruling pt-5">
                {/* The client's own mark, not a stock portrait: with no photo
                    on file this is the part a reader can actually verify, since
                    the same logo is in the strip on the home page. */}
                <span className="relative size-12 shrink-0 overflow-hidden rounded-sm border border-ruling bg-white">
                  <Image
                    src={t.avatar}
                    alt={t.avatarAlt}
                    fill
                    sizes="48px"
                    className="object-contain p-1.5"
                  />
                </span>
                <span className="min-w-0">
                  <span className="block text-sm font-semibold text-ink">
                    {t.name}
                  </span>
                  <span className="mt-0.5 block text-xs text-ink-mid">
                    {t.context}
                  </span>
                </span>
              </figcaption>
            </div>

            {/* Blueprint tint, the system's fill for content that is being
                singled out. The receipt is the argument this page makes, so it
                gets the one panel that is not the same colour as everything
                else on the band. */}
            <div className="flex flex-col justify-center border-t border-ruling bg-blueprint-tint p-7 sm:border-t-0 sm:border-l sm:p-9">
              <p className="text-xs font-semibold tracking-[0.25em] text-ink-mid uppercase">
                {t.spend.label}
              </p>
              <p className="mt-4 font-mono text-4xl leading-none text-ink sm:text-5xl">
                {t.spend.total}
              </p>
              <p className="mt-4 text-sm leading-relaxed text-pretty text-ink-mid">
                {t.spend.scope}
              </p>
            </div>
          </figure>
        </Reveal>
      </Container>
    </section>
  );
}
