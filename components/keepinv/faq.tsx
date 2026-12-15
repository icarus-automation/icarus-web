import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { FaqAccordion } from "@/components/faq/accordion";

/**
 * The last five doubts, answered on the page rather than in a Messenger thread.
 *
 * Cold traffic from an ad does not send a message while it still has a question
 * outstanding, and every one of these is a question we already answer by hand
 * several times a week. They are ordered the way they actually arrive: is the
 * price real, will you set it up, can my staff use it, do I need the expensive
 * one, what if it doesn't do X, and can I start small.
 *
 * The RFID question is the one that costs money to get wrong. The ad talks about
 * auditing a room in seconds, so a reader assumes RFID is in the ₱4,499 box; it
 * is not, and the honest answer talks most of them out of the ₱34,999 one.
 *
 * Exported because `app/solutions/keepinv/page.tsx` publishes the same list as
 * FAQPage structured data, and nothing may be asserted there that is not visible
 * here.
 */
export const keepinvFaqs = [
  {
    question: "Is it really one payment?",
    answer:
      "Yes. You pay once, the software is yours, and updates keep coming. No monthly fee, no per-branch fee, nothing that expires.",
  },
  {
    question: "Do you set it up for us?",
    answer:
      "Yes. We install the hardware on site, move your records over, and train your staff until they can run the counter without us.",
  },
  {
    question: "We’re not technical. Is that a problem?",
    answer:
      "Most of the businesses we work with aren’t either. You tell us how your shop works; the technical side is our job.",
  },
  {
    // Still the longest answer here, and it stays that way. It is the only one
    // that talks a reader OUT of the expensive package, which is the whole
    // reason it is credible — trimming it to match the others would take the
    // "only if you audit regularly" qualifier with it.
    question: "Do we need RFID, or is barcode enough?",
    answer:
      "For most shops, barcode is enough. You scan one item at a time at the counter, which is what the Counter bundles are for. RFID counts a whole room at once, so it pays off only if you audit hundreds of items regularly. Ask on the demo and we’ll say which one you need.",
  },
  {
    question: "What if we need something Keep Inv doesn’t do yet?",
    answer:
      "Tell us. We build custom features on top of Keep Inv and quote them before any work starts.",
  },
  {
    question: "Can we start with the software and add hardware later?",
    answer:
      "Yes. Take the license now, run it on a device you already own, and message us when you’re ready for the printers.",
  },
] as const;

export function KeepInvFaq() {
  return (
    // Folio, same as the pricing band above it, so the ruling line carries the
    // separation rather than a second tonal step. The accordion is the raised
    // surface here; a raised band under it would flatten the pair.
    <section className="border-t border-ruling py-20 sm:py-24">
      <Container className="max-w-4xl">
        <SectionHeading
          title="Before you message us"
          subtitle="The ones that come up first, answered here."
        />
        <div className="mt-10">
          <FaqAccordion items={keepinvFaqs} />
        </div>
      </Container>
    </section>
  );
}
