import {
  Radio,
  Monitor,
  Boxes,
  Printer,
  ShieldCheck,
  Wallet,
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
const features = [
  {
    icon: Radio,
    title: "RFID audits in seconds",
    description:
      "Sweep a room with a handheld RFID reader and audit thousands of assets in seconds. Anything missing shows up immediately.",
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
      "Know what you have, where it is, and what’s being sold. Assets and stock in one place.",
  },
  {
    icon: Printer,
    title: "Printer and scanner integrated",
    description:
      "Label printers, receipt printers, and barcode scanners work out of the box. No fiddly setup.",
  },
  {
    icon: ShieldCheck,
    title: "Anti-theft by design",
    description:
      "Every movement is accounted for. Discrepancies surface instantly, protecting you from internal loss.",
  },
  {
    icon: Wallet,
    title: "Enterprise power, small-business price",
    description:
      "The capability big retailers pay for monthly, for ₱1,499 once. One payment, no subscription.",
  },
] as const;

export function KeepInvFeatures() {
  return (
    <section className="py-20 sm:py-28">
      <Container>
        <SectionHeading
          title="Everything a growing store needs"
          subtitle="Every feature below is in the software. There is no locked tier and nothing to upgrade to."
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
