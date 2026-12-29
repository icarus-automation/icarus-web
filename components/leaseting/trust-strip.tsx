import { BellRing, FileSpreadsheet, House, ReceiptText } from "lucide-react";
import { leasetingTrust } from "@/content/leaseting";
import { Container } from "@/components/ui/container";

const icons = [House, BellRing, FileSpreadsheet, ReceiptText];

export function LeasetingTrustStrip() {
  return (
    <section aria-label="About Leaseting" className="border-b border-ruling bg-white">
      <Container>
        <ul className="grid gap-x-8 gap-y-4 py-7 sm:grid-cols-2 lg:grid-cols-4">
          {leasetingTrust.map((fact, i) => {
            const Icon = icons[i];
            return (
              <li key={fact} className="flex items-start gap-3">
                <Icon
                  aria-hidden
                  className="mt-0.5 size-5 shrink-0 text-blueprint-deep"
                  strokeWidth={1.75}
                />
                <span className="text-[0.9375rem] leading-snug font-medium text-balance text-ink">
                  {fact}
                </span>
              </li>
            );
          })}
        </ul>
      </Container>
    </section>
  );
}
