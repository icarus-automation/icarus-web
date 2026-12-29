import Image from "next/image";
import { leasetingOperations as operations } from "@/content/leaseting";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/reveal";

/**
 * The one section on the dark ink colour. The peso figures are in Geist Mono
 * because the display face has no peso sign.
 */
export function LeasetingOperations() {
  const { example, notice, items } = operations;

  return (
    <section className="bg-ink py-16 text-white sm:py-20">
      <Container>
        <SectionHeading
          align="left"
          tone="dark"
          // One line from 1024px, so it needs more than the usual heading width.
          // Below that, a line for each sentence.
          className="max-w-none"
          title={
            <>
              <span className="block lg:inline">{operations.title} </span>
              <span className="block text-blueprint lg:inline">{operations.accent}</span>
            </>
          }
        />

        <div className="mt-10 grid gap-12 lg:grid-cols-[2fr_1fr] lg:gap-14">
          <Stagger as="ul" className="grid gap-x-10 sm:grid-cols-2">
            {items.map((item) => (
              <StaggerItem
                as="li"
                key={item.title}
                className="border-t border-white/15 pt-3.5 pb-4 sm:pt-4 sm:pb-5"
              >
                <h3 className="text-base font-semibold text-white">{item.title}</h3>
                <p className="mt-1 text-[0.9375rem] leading-relaxed text-pretty text-white/75">
                  {item.text}
                </p>
              </StaggerItem>
            ))}
          </Stagger>

          <Reveal className="grid content-start gap-10 sm:grid-cols-2 lg:grid-cols-1">
            <table className="w-full self-start text-left">
              <caption className="pb-3 text-left text-sm text-white/75">
                {example.caption}
              </caption>
              <tbody className="font-mono text-sm tabular-nums">
                {example.rows.map((row) => (
                  <tr key={row.label} className="border-t border-white/15">
                    <th scope="row" className="py-2.5 font-normal text-white/75">
                      {row.label}
                    </th>
                    <td className="py-2.5 text-right">{row.amount}</td>
                  </tr>
                ))}
                <tr className="border-t border-white/60 text-base">
                  <th scope="row" className="py-3 font-medium">
                    {example.total.label}
                  </th>
                  <td className="py-3 text-right font-medium">
                    {example.total.amount}
                  </td>
                </tr>
              </tbody>
            </table>

            <figure>
              {/* Cut where the printing stops. The rest of the page is blank. */}
              <div className="aspect-589/425 overflow-hidden rounded-sm bg-white">
                <Image
                  src={notice.src}
                  alt={notice.alt}
                  width={notice.w}
                  height={notice.h}
                  quality={90}
                  sizes="(min-width: 1024px) 350px, (min-width: 640px) 45vw, 92vw"
                  className="h-auto w-full"
                />
              </div>
              <figcaption className="mt-3 text-sm text-white/75">
                {notice.caption}
              </figcaption>
            </figure>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
