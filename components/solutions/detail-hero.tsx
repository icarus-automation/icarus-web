import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { site } from "@/content/site";
import type { LogoGround } from "@/content/leaseting";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Reveal } from "@/components/motion/reveal";
import { cn } from "@/lib/utils";

/**
 * Reusable hero for a solution detail page. This is the template future
 * solution items should compose from (not the Keep Inv page). Visual-first:
 * a big logo tile + one headline + one line. No pricing, no demo URL by
 * design — the single conversion path is the free-demo CTA.
 *
 * `aside` replaces the logo tile when a page has something better to put in the
 * first viewport. A mark in a 4:3 box tells a visitor nothing they did not
 * already get from the h1 beside it, so any page that can show the product
 * working should — /solutions/leaseting passes its Kit panel here. The tile is
 * the fallback, not the intent.
 *
 * `logoGround` is a property of the artwork, not a style choice. Keep Inv's mark
 * is a raster with a baked dark background and has to cover an ink tile;
 * Leaseting's was redrawn on transparency in Aug 2026 and has to be padded onto
 * a light one. Covering the transparent mark onto ink puts navy artwork on a
 * navy ground and crops it — that is a bug, not a variant.
 */
export function SolutionDetailHero({
  name,
  logo,
  logoGround = "dark",
  status,
  oneLiner,
  description,
  aside,
}: {
  name: string;
  logo: string;
  logoGround?: LogoGround;
  status?: string;
  oneLiner: string;
  description?: string;
  aside?: React.ReactNode;
}) {
  const dark = logoGround === "dark";

  return (
    <section className="marble relative overflow-hidden pt-28 pb-16 sm:pt-36 sm:pb-20">
      <Container>
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div>
            <Reveal>
              {status && <Badge>{status}</Badge>}
              <h1 className="mt-4 font-display text-4xl leading-[1.1] text-balance text-ink sm:text-5xl">
                {name}
              </h1>
              <p className="mt-4 max-w-xl text-xl leading-snug text-blueprint-deep">
                {oneLiner}
              </p>
              {description && (
                <p className="mt-5 max-w-xl text-lg leading-relaxed text-ink-mid">
                  {description}
                </p>
              )}
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Button href={site.cta.href} size="lg">
                  {site.cta.label}
                  <ArrowRight className="size-4" />
                </Button>
                <Button href={site.facebook} variant="ghost" size="lg">
                  Message us on Facebook
                </Button>
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.15}>
            {aside ?? (
              <div
                className={cn(
                  "relative aspect-4/3 overflow-hidden rounded-sm border",
                  dark
                    ? "border-ink/20 bg-ink"
                    : "border-ruling bg-folio-raised",
                )}
              >
                <Image
                  src={logo}
                  alt={`${name} logo`}
                  fill
                  priority
                  sizes="(min-width: 1024px) 50vw, 90vw"
                  className={dark ? "object-cover" : "object-contain p-10"}
                />
              </div>
            )}
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
