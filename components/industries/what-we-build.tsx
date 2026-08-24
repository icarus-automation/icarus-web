import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Blocks } from "lucide-react";
import { site } from "@/content/site";
import { industrySolution, type LiveIndustry } from "@/content/industries";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { Stagger, StaggerItem } from "@/components/motion/reveal";

const card =
  "group flex h-full flex-col rounded-sm border border-ruling bg-folio-raised p-7 transition-colors duration-200 hover:border-ink/30 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blueprint-deep";

/**
 * The answer to the band above it: the product, and the work that is not a
 * product. Two cards of equal weight — the custom half is most of what we
 * actually do, so it does not get demoted to a footnote under the product.
 *
 * Neither card carries a hero raster. A 16:9 mark on the product card and
 * nothing on the custom card would leave one column half empty, and the grid
 * rule forbids fixing that with a column span. Both lead with a 56px mark
 * instead, so the row reads as two peers.
 *
 * Modules are not listed here on purpose: that is the Leaseting page's job,
 * and repeating its grid would make this page a reskin of it.
 */
export function IndustryWhatWeBuild({
  build,
}: {
  build: LiveIndustry["page"]["build"];
}) {
  return (
    <section className="py-20 sm:py-24">
      <Container>
        <SectionHeading
          align="left"
          title={
            <>
              {build.title}{" "}
              <span className="text-blueprint-deep">{build.accent}</span>
            </>
          }
          subtitle={build.subtitle}
        />

        <Stagger as="ul" delay={0.1} className="mt-12 grid gap-5 lg:grid-cols-2">
          <StaggerItem as="li">
            <Link href={industrySolution.href} className={card}>
              {/* The Leaseting mark was redrawn on transparency in Aug 2026.
                  It gets a white tile and padding; the old baked-dark treatment
                  (bg-ink + object-cover) now crops navy artwork onto navy, and
                  is still correct only for Keep Inv. See `logoGround`. */}
              <span className="relative size-14 shrink-0 overflow-hidden rounded-sm border border-ruling bg-white">
                <Image
                  src={industrySolution.logo}
                  alt=""
                  fill
                  sizes="56px"
                  className={
                    industrySolution.logoGround === "dark"
                      ? "object-cover"
                      : "object-contain p-2"
                  }
                />
              </span>
              <h3 className="mt-5 font-display text-2xl text-ink">
                {industrySolution.name}
              </h3>
              <p className="mt-3 text-base leading-relaxed text-pretty text-ink-mid">
                {industrySolution.description}
              </p>
              {/* No status row. Leaseting carries no maturity label anywhere on
                  the site (see content/leaseting.ts). The footer keeps the exact
                  spacing of its neighbour so the two cards still read as peers —
                  removing the chip must not also remove the rhythm. */}
              <div className="mt-auto pt-6">
                <div className="border-t border-ruling pt-4">
                  {/* blueprint-pressed, not deep: deep measures 4.42:1 on
                      folio-raised and fails AA at this size. Do not "restore" it. */}
                  <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-blueprint-pressed">
                    Explore {industrySolution.name}
                    <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
                  </span>
                </div>
              </div>
            </Link>
          </StaggerItem>

          <StaggerItem as="li">
            <Link href={site.cta.href} className={card}>
              <span className="flex size-14 shrink-0 items-center justify-center rounded-sm bg-blueprint-tint text-blueprint-deep">
                <Blocks className="size-6" strokeWidth={1.75} />
              </span>
              <h3 className="mt-5 font-display text-2xl text-ink">
                {build.custom.title}
              </h3>
              <p className="mt-3 text-base leading-relaxed text-pretty text-ink-mid">
                {build.custom.description}
              </p>
              <div className="mt-auto pt-6">
                <div className="border-t border-ruling pt-4">
                  <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-blueprint-pressed">
                    {build.custom.cta}
                    <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
                  </span>
                </div>
              </div>
            </Link>
          </StaggerItem>
        </Stagger>
      </Container>
    </section>
  );
}
