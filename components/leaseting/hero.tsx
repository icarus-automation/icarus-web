import Image from "next/image";
import {
  leaseting,
  leasetingHero as hero,
  promoVideoId,
} from "@/content/leaseting";
import { site } from "@/content/site";
import { LeasetingCta } from "@/components/leaseting/cta";
import { YouTubeEmbed } from "@/components/ui/youtube-embed";

/**
 * The headline and the two buttons, with the promo video beside them, or under
 * them on a phone. Nothing here has an entrance animation or waits for
 * JavaScript, so the text shows on the first paint.
 */
export function LeasetingHero() {
  return (
    <section className="border-b border-ruling pt-16 sm:pt-18">
      <div className="mx-auto grid max-w-6xl lg:grid-cols-[1fr_1.05fr] lg:items-center lg:gap-14">
        <div className="px-5 pt-10 pb-12 sm:px-8 sm:pt-14 lg:py-24 lg:pr-0">
          <p className="flex items-center gap-2.5">
            <Image
              src={leaseting.logo}
              alt=""
              width={48}
              height={48}
              className="-ml-2 size-12"
            />
            <span className="leading-tight">
              <span className="block text-lg font-semibold text-ink">
                {leaseting.name}
              </span>
              <span className="block text-sm text-ink-mid">by {site.name}</span>
            </span>
          </p>
          <h1 className="mt-6 font-display text-[2.75rem] leading-[1.05] text-ink sm:text-6xl">
            <span className="block">{hero.title}</span>
            <span className="block text-blueprint-deep">{hero.accent}</span>
          </h1>
          <p className="mt-5 max-w-lg text-lg leading-relaxed text-pretty text-ink-mid">
            {hero.description}
          </p>
          <LeasetingCta className="mt-8" />
        </div>

        <div className="px-5 pb-12 sm:px-8 sm:pb-14 lg:py-16 lg:pl-0">
          <YouTubeEmbed id={promoVideoId} title="Leaseting promo video" />
        </div>
      </div>
    </section>
  );
}
