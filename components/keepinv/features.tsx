import {
  Radio,
  Monitor,
  Boxes,
  Printer,
  ShieldCheck,
  Store,
} from "lucide-react";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { Stagger, StaggerItem } from "@/components/motion/reveal";

/**
 * What "all features included" actually means, spelled out. The pricing card
 * used to end on the line "All features unlocked", which tells a buyer nothing
 * and reads as filler next to a real number. This grid is the answer to that
 * question, which is why it sits above the price rather than below it.
 */
/**
 * Six things the software does. The sixth used to be "Enterprise power,
 * small-business price" — a pitch, not a feature, and one that repeated the
 * price the hero states, the assurance under the hero buttons, and the pricing
 * band's own heading. A reader met "₱1,499, one payment" four times before
 * reaching the cards that sell it.
 *
 * Multi-branch replaced it because it is real (Irene Caleda runs two branches on
 * one license) and it is the one capability on this list nothing else on the
 * page mentions. The claim is scoped exactly the way the FAQ scopes it: no
 * per-branch fee on the LICENSE. Each branch still needs its own hardware.
 */
const features = [
  {
    icon: Radio,
    title: "RFID audits in seconds",
    description:
      "Sweep a room with a handheld reader. Thousands of assets in seconds, and anything missing shows up.",
  },
  {
    icon: Monitor,
    title: "Modern, friendly POS",
    description:
      "A fast point-of-sale your staff learns in minutes, with thermal receipt printing built in.",
  },
  {
    icon: Boxes,
    title: "Full inventory tracking",
    description:
      "Know what you have, where it is, and what’s selling. Assets and stock in one place.",
  },
  {
    icon: Printer,
    title: "Printer and scanner integrated",
    description:
      "Label printers, receipt printers and barcode scanners work out of the box.",
  },
  {
    icon: ShieldCheck,
    title: "Anti-theft by design",
    description:
      "Every movement is accounted for. Discrepancies surface the moment they appear.",
  },
  {
    icon: Store,
    title: "Every branch on one license",
    description:
      "Run a second or third shop on the same software. No per-branch fee.",
  },
] as const;

export function KeepInvFeatures() {
  return (
    <section className="py-20 sm:py-28">
      <Container>
        <SectionHeading
          title="Everything a growing store needs"
          subtitle="All of it is in the software. No locked tier, nothing to upgrade to."
        />
        <Stagger as="ul" className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => (
            <StaggerItem
              as="li"
              key={feature.title}
              className="rounded-sm border border-ruling bg-folio-raised p-6"
            >
              <div className="flex size-11 items-center justify-center rounded-sm bg-blueprint-tint text-blueprint-deep">
                <feature.icon className="size-5" />
              </div>
              <h3 className="mt-4 text-lg font-semibold text-ink">
                {feature.title}
              </h3>
              <p className="mt-2 text-base leading-relaxed text-pretty text-ink-mid">
                {feature.description}
              </p>
            </StaggerItem>
          ))}
        </Stagger>
      </Container>
    </section>
  );
}
