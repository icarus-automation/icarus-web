import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { featuredProduct, type FeaturedProduct as Product } from "@/content/featured";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Reveal } from "@/components/motion/reveal";

function Visual({ visual }: { visual: Product["visual"] }) {
  if (visual.kind === "mark") {
    return (
      <div className="relative aspect-square overflow-hidden rounded-sm border border-ruling bg-folio-raised">
        <Image
          src={visual.src}
          alt={visual.alt}
          fill
          sizes="(min-width: 1024px) 50vw, 90vw"
          className="object-contain"
        />
      </div>
    );
  }

  // The same window the floor plan has on /solutions/leaseting. Half a container
  // is too narrow to read the app's text, so pick a screen that works by colour.
  return (
    <div className="overflow-hidden rounded-sm bg-white shadow-[0_40px_80px_-40px_rgb(10_27_46/0.45)] ring-1 ring-ink/12">
      <div className="flex h-9 items-center justify-between border-b border-ruling px-4">
        <span className="flex items-center gap-2 text-sm font-semibold text-ink">
          <Image src={visual.logo} alt="" width={20} height={20} className="size-5" />
          {visual.name}
        </span>
        <span aria-hidden className="flex gap-1.5">
          {[0, 1, 2].map((dot) => (
            <span key={dot} className="size-2 rounded-full bg-ink/15" />
          ))}
        </span>
      </div>
      <Image
        src={visual.src}
        alt={visual.alt}
        width={visual.width}
        height={visual.height}
        // Next re-encodes at 75 by default, which blurs 1px strokes and small text.
        quality={90}
        sizes="(min-width: 1024px) 520px, 94vw"
        className="h-auto w-full"
      />
    </div>
  );
}

/** Which product this shows, and all of its copy, is set in `content/featured.ts`. */
export function FeaturedProduct() {
  const { title, description, highlights, cta, visual } = featuredProduct;

  return (
    <section className="overflow-hidden py-20 sm:py-28">
      <Container>
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <Reveal className="relative order-2 lg:order-1">
            <Visual visual={visual} />
          </Reveal>

          <div className="order-1 lg:order-2">
            <Reveal>
              <Badge>Featured product</Badge>
              <h2 className="mt-4 font-display text-3xl leading-tight text-balance text-ink sm:text-4xl">
                {title}
              </h2>
              <p className="mt-4 text-lg leading-relaxed text-ink-mid">
                {description}
              </p>
            </Reveal>
            <ul className="mt-7 space-y-4">
              {highlights.map((item, i) => (
                <Reveal as="li" key={item.title} delay={0.08 * (i + 1)}>
                  <div className="flex gap-4">
                    <div className="flex size-10 shrink-0 items-center justify-center rounded-sm bg-blueprint-tint text-blueprint-deep">
                      <item.icon className="size-5" />
                    </div>
                    <div>
                      <p className="font-semibold text-ink">{item.title}</p>
                      <p className="text-sm text-ink-mid">{item.description}</p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </ul>
            <Reveal delay={0.35}>
              <Button href={cta.href} size="lg" className="mt-8">
                {cta.label}
                <ArrowRight className="size-4" />
              </Button>
            </Reveal>
          </div>
        </div>
      </Container>
    </section>
  );
}
