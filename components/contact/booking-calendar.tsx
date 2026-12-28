"use client";

import { useEffect, useRef, useState } from "react";
import { site } from "@/content/site";
import { cn } from "@/lib/utils";

/**
 * Google's scheduler takes a few seconds to arrive and used to leave an empty
 * white box until it did. A label holds the space, then the two cross-fade.
 * Google's page has no background of its own, so the label has to leave: anything
 * left behind the frame shows through the finished calendar.
 *
 * The embed is a fixed 1200px tall and cannot be measured from here, so the
 * wrapper is the thing that scrolls: it clips the iframe to a readable height and
 * takes the scrollbar itself. `overflow-x-hidden` pins it to one axis, which is
 * the difference between a calendar you scroll and a calendar you can knock
 * sideways on a trackpad.
 *
 * `data-lenis-prevent` matters. Lenis drives the page's scroll and would
 * otherwise swallow the wheel event over this box and carry on scrolling the
 * page behind it.
 */
export function BookingCalendar() {
  const frame = useRef<HTMLIFrameElement>(null);
  const [waiting, setWaiting] = useState(false);

  // The frame is served visible, and hidden only while there is something to wait for: this is
  // the page's whole job, so a slow script must never hold back a calendar that
  // already arrived. `contentDocument` reads null once Google's cross-origin page
  // is in. If the load event never comes, it is shown after eight seconds anyway.
  useEffect(() => {
    if (!frame.current?.contentDocument) return;
    setWaiting(true);
    const timer = setTimeout(() => setWaiting(false), 8000);
    return () => clearTimeout(timer);
  }, []);

  // Google paints its first slots a beat after its load event, hence the delay.
  const fade = cn(
    "transition-opacity duration-200 ease-snap",
    !waiting && "delay-400",
  );

  return (
    <div
      data-lenis-prevent
      className="relative h-[540px] overflow-x-hidden overflow-y-auto rounded-sm border border-ruling bg-white sm:h-[640px]"
    >
      <p
        aria-hidden
        className={cn(
          "absolute inset-0 flex items-center justify-center text-sm text-ink-mid",
          fade,
          !waiting && "opacity-0",
        )}
      >
        Loading the calendar
      </p>
      <iframe
        ref={frame}
        src={site.bookingUrl}
        title="Book a free demo with Icarus.Automation"
        onLoad={() => setWaiting(false)}
        className={cn(
          "relative block h-300 w-full",
          fade,
          waiting && "opacity-0",
        )}
        loading="lazy"
      />
    </div>
  );
}
