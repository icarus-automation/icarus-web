import Image from "next/image";
import { ArrowRight, Check } from "lucide-react";
import { site } from "@/content/site";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Reveal } from "@/components/motion/reveal";

/**
 * Keep Inv is the one page on this site that takes cold traffic: it is the
 * landing target for Facebook ads, so the reader arrives knowing nothing and
 * leaves in about four seconds unless the offer is legible immediately. That is
 * why the price is in the hero rather than saved for the pricing band, and why
 * the three assurances sit under the buttons instead of being discovered later.
 *
 * All Keep Inv copy is written inline, on purpose. There is no `content/keepinv.ts`
 * any more: the page is read and edited as a page, not assembled from a data file
 * three directories away. The one exception is the price, which is also published
 * as an Offer in `lib/schema.ts` and has to be changed in both.
 */
const assurances = [
  "₱1,499 one-time, lifetime access",
  "No monthly fee, ever",
  "Runs on hardware you already own",
];

export function KeepInvHero() {
  return (
    <section className="marble relative overflow-hidden pt-28 pb-16 sm:pt-36 sm:pb-20">
      <Container>
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div>
            <Reveal>
              <Badge>Live product</Badge>
              <h1 className="mt-4 font-display text-4xl leading-[1.1] text-balance text-ink sm:text-5xl">
                Keep Inv
                <span className="block text-blueprint-deep">
                  Inventory and POS you pay for once
                </span>
              </h1>
              {/* Two clauses, not four. The old 31-word version also carried the
                  price and the no-subscription line, which are the two assurances
                  sitting directly beneath the buttons — a cold reader got the
                  same two facts twice before scrolling once. */}
              <p className="mt-5 max-w-xl text-lg leading-relaxed text-pretty text-ink-mid">
                Ring up sales, track every item, and sweep a whole stockroom with
                an RFID reader in seconds.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Button href={site.cta.href} size="lg">
                  {site.cta.label}
                  <ArrowRight className="size-4" />
                </Button>
                <Button href="#pricing" variant="secondary" size="lg">
                  See pricing
                </Button>
              </div>
              {/* The three objections a shop owner raises before they read
                  anything else. Inter, not display: the peso glyph is missing
                  from Marcellus. */}
              <ul className="mt-7 flex flex-col gap-2.5 sm:flex-row sm:flex-wrap sm:gap-x-6">
                {assurances.map((line) => (
                  <li
                    key={line}
                    className="flex items-center gap-2 text-sm text-ink-mid"
                  >
                    <Check className="size-4 shrink-0 text-blueprint-deep" />
                    {line}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>

          <Reveal delay={0.15}>
            {/* Square, because the mark is square. This used to be a 4:3 box
                with `object-cover`, which quietly sliced the top and bottom off
                the brand art. Matching the box to the file is what shows it
                whole; do not reintroduce a ratio the source does not have. */}
            <div className="relative mx-auto aspect-square w-full max-w-md overflow-hidden rounded-sm border border-ruling">
              <Image
                src="/assets/products/keep-inv-mark.png"
                alt="The Keep Inv inventory and POS system logo"
                fill
                priority
                sizes="(min-width: 1024px) 448px, 90vw"
                className="object-cover"
              />
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
