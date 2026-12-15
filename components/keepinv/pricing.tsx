import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { site } from "@/content/site";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { FacebookIcon } from "@/components/icons/facebook";
import { Stagger, StaggerItem } from "@/components/motion/reveal";
import { cn } from "@/lib/utils";

/**
 * Four packages, one axis: how much of the hardware you want us to bring.
 *
 * There is no BASIC and no PRO any more. Splitting the software in two forced
 * every feature line to be written as a comparison ("Everything in BASIC", "All
 * features unlocked") instead of as a thing the buyer gets, and it made the
 * cheapest row the one that reads first. One software price means every bullet
 * on this band can name something real.
 *
 * **No "Everything in the previous package" lines.** Each list is complete on its
 * own. A stacked list only works when the reader is comparing two cards side by
 * side and reads them in order, which is not what a reader arriving from an ad
 * does: they find the price they can afford and read that one card. A card that
 * defers half its contents to the card on its left is unreadable to them.
 *
 * The cost of that is repetition down the row, which is the correct cost to pay.
 *
 * **Barcode and RFID are different setups and the cards must say so.** The two
 * middle bundles are barcode: a scanner reads one item at a time at the counter.
 * RFID is what audits a whole room in seconds, and it needs a handheld reader and
 * a tag on every item, which is the entire reason for the gap between ₱7,999 and
 * ₱34,999. A buyer who saw the RFID claim in the ad will assume it is in the
 * ₱4,499 box unless told otherwise, so both barcode cards say "no RFID" outright
 * rather than leaving it to be discovered after payment.
 *
 * **These figures are also published as schema.org Offers in `lib/schema.ts`.**
 * Google will print what it finds there in a search result, so a price changed
 * here and not there is worse than either number alone.
 */
const packages = [
  {
    name: "Software License",
    subtitle: "Bring your own hardware",
    price: "₱1,499",
    period: "one-time, lifetime access",
    description:
      "The whole system, on the computer, tablet, or phone your shop already runs.",
    features: [
      "Full inventory and asset tracking",
      "POS with receipt printing",
      "Barcode scanning and label printing",
      "RFID ready, reader sold separately",
      "Cloud-based, works on any device",
      "Lifetime updates, no monthly fee",
    ],
    featured: false,
  },
  {
    name: "Counter Bundle",
    subtitle: "Barcode setup",
    price: "₱4,499",
    period: "one-time",
    description:
      "The license and the counter hardware, installed and ready to ring up sales.",
    features: [
      "Keep Inv software license",
      "Thermal receipt printer",
      "Barcode reader",
      "Starter rolls of thermal paper",
      "Barcode setup, no RFID",
      "Installed and configured for you",
    ],
    featured: false,
  },
  {
    name: "Counter & Stockroom",
    subtitle: "Barcode setup",
    price: "₱7,999",
    period: "one-time",
    description:
      "Sell at the counter and label what’s on the shelf, out of the same system.",
    features: [
      "Keep Inv software license",
      "Thermal receipt printer",
      "Barcode reader",
      "Label printer for stock and shelf labels",
      "Rolls for both printers",
      "Barcode setup, no RFID",
      "Installed and configured for you",
    ],
    featured: true,
  },
  {
    name: "RFID Sweep",
    subtitle: "RFID setup",
    price: "₱34,999",
    period: "one-time",
    description:
      "The one that audits a whole room in seconds instead of one item at a time.",
    features: [
      "Keep Inv software license",
      "Handheld RFID reader",
      "1,000 RFID tags",
      "Thermal receipt printer",
      "No label printer, tags replace labels",
      "Installed and configured for you",
    ],
    featured: false,
  },
] as const;

export function KeepInvPricing() {
  return (
    <section id="pricing" className="py-20 sm:py-28">
      <Container>
        {/* Both hardware paths stay named in the subtitle. This is the sentence
            that stops a reader assuming RFID is in the ₱4,499 box, which is the
            one misreading on this page that costs money to correct after
            payment. Shorten it further only if both words survive. */}
        <SectionHeading
          title="One payment. Yours for life."
          subtitle="Every package includes the full license. What changes is the hardware: barcode at the counter, or RFID to sweep a whole room."
        />
        {/* Two across from md, four only at xl. Four columns inside a 1152px
            container is 273px a card, which is enough for these lists and not a
            pixel more; forcing it any earlier is what makes a price card start
            hyphenating. */}
        <Stagger className="mt-14 grid items-stretch gap-5 md:grid-cols-2 xl:grid-cols-4">
          {packages.map((pkg) => (
            <StaggerItem
              key={pkg.name}
              className={cn(
                "flex h-full flex-col rounded-sm border p-6",
                // The recommended package reads brighter than the band and the
                // rows beside it. That is the whole signal; there is no shadow
                // and no tint doing a second job.
                pkg.featured
                  ? "border-blueprint-deep bg-white"
                  : "border-ruling bg-folio-raised",
              )}
            >
              <h3 className="text-lg font-semibold text-ink">{pkg.name}</h3>
              <p className="mt-0.5 text-xs font-medium tracking-wide text-ink-mid uppercase">
                {pkg.subtitle}
              </p>
              {/* The badge gets its own row directly above the price, and every
                  card reserves that row whether it carries a badge or not.
                  Sharing a line with anything else is what broke this twice: the
                  chip is ~98px of a 273px card at four across, so a neighbour
                  either wraps or the price drops out of line with the other
                  three. An empty 28px slot costs nothing here — the cards carry
                  slack at the bottom anyway, and this only moves it upward. */}
              <div className="mt-4 flex min-h-7 items-center">
                {pkg.featured && (
                  <Badge className="whitespace-nowrap text-[11px]">
                    Recommended
                  </Badge>
                )}
              </div>
              {/* Geist Mono. The display face has no ₱ and would fall back
                  mid-number. */}
              <p className="mt-1 font-mono text-4xl leading-none tracking-tight text-ink">
                {pkg.price}
              </p>
              <p className="mt-2 text-sm text-ink-mid">{pkg.period}</p>
              <p className="mt-3 text-sm leading-relaxed text-pretty text-ink-mid">
                {pkg.description}
              </p>
              <ul className="mt-5 space-y-2.5">
                {pkg.features.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-start gap-2.5 text-sm text-ink"
                  >
                    <Check className="mt-0.5 size-4 shrink-0 text-ink-mid" />
                    {feature}
                  </li>
                ))}
              </ul>
              <div className="mt-auto pt-7">
                {/* "Message us on Facebook" wrapped to two lines at four
                    across, which made the row of buttons ragged. The mark says
                    "Facebook" faster than the word does and in a quarter of the
                    width, so the label keeps only the part the word could not
                    carry. Every price still ends in the same button. */}
                <Button
                  href={site.facebook}
                  variant={pkg.featured ? "primary" : "secondary"}
                  className="w-full"
                >
                  <FacebookIcon className="size-4 shrink-0" />
                  Message us
                </Button>
              </div>
            </StaggerItem>
          ))}
        </Stagger>

        {/* Where the retired "Custom" tier went. It was a fourth card with no
            price on it, competing for width with three that had one. As a line
            it still catches the reader whose shop needs something else, without
            making the grid pay for them. */}
        <p className="mx-auto mt-10 max-w-2xl text-center text-base leading-relaxed text-pretty text-ink-mid">
          More tags, more printers, more branches, or a feature Keep Inv doesn’t
          have yet?{" "}
          <Link
            href={site.cta.href}
            className="group/link inline-flex items-center gap-1 font-medium whitespace-nowrap text-blueprint-pressed transition-colors hover:text-blueprint-deep"
          >
            Tell us what your shop needs
            <ArrowRight className="size-4 transition-transform duration-300 group-hover/link:translate-x-1" />
          </Link>
        </p>
      </Container>
    </section>
  );
}
