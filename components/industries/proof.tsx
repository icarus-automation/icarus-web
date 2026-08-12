import Image from "next/image";
import type { LiveIndustry } from "@/content/industries";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { Stagger, StaggerItem } from "@/components/motion/reveal";

/**
 * The industry's own slice of the client list, not the home marquee. Three
 * logos standing still at a readable size say more here than six sliding past:
 * the visitor is on this page to check whether we have done this before, and a
 * moving strip reads as decoration rather than as an answer.
 */
export function IndustryProof({
  proof,
  clients,
}: {
  proof: LiveIndustry["page"]["proof"];
  clients: LiveIndustry["clients"];
}) {
  return (
    <section className="border-y border-ruling bg-folio-raised py-20 sm:py-24">
      <Container>
        <SectionHeading title={proof.title} subtitle={proof.subtitle} />

        <Stagger
          as="ul"
          delay={0.1}
          className="mt-14 flex flex-wrap items-center justify-center gap-x-14 gap-y-10 sm:gap-x-20"
        >
          {clients.map((client) => (
            <StaggerItem as="li" key={client.name}>
              <Image
                src={client.logo}
                alt={client.name}
                width={client.w}
                height={client.h}
                sizes="(max-width: 640px) 150px, 190px"
                className="h-14 w-auto object-contain opacity-60 grayscale transition duration-500 ease-[cubic-bezier(0.21,0.47,0.32,0.98)] hover:opacity-100 hover:grayscale-0 sm:h-16"
              />
            </StaggerItem>
          ))}
        </Stagger>
      </Container>
    </section>
  );
}
