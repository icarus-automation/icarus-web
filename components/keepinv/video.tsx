import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/motion/reveal";

/**
 * The YouTube **video id**, not the share link and not the tracking token.
 *
 * A share URL looks like `https://youtu.be/uLoLeYwUV-w?si=HkWv56Zqhc2x1MvN`.
 * The id is the path segment before the `?` (`uLoLeYwUV-w`, always 11
 * characters). `si=` is a share-attribution token that changes every time you
 * press Share; embedding it produces a player that fails to load, which is
 * exactly how this file spent its last revision.
 *
 * YouTube is scaffolding. When we host our own encode, this constant and the
 * iframe go, the section heading does not.
 */
const YOUTUBE_ID = "uLoLeYwUV-w";

export function KeepInvVideo() {
  return (
    <section className="border-y border-ruling bg-folio-raised py-20 sm:py-24">
      <Container className="max-w-4xl">
        <SectionHeading
          title="See it before you decide"
          subtitle="No sign-up and no sales call to get this far. Press play."
        />
        <Reveal delay={0.1}>
          <div className="mt-10 overflow-hidden rounded-sm border border-ruling">
            <iframe
              className="aspect-video w-full"
              src={`https://www.youtube-nocookie.com/embed/${YOUTUBE_ID}`}
              title="Keep Inv product video"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
              loading="lazy"
            />
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
