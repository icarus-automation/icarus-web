"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import { useInView } from "motion/react";
import { leasetingDemo as demo } from "@/content/leaseting";
import { Button } from "@/components/ui/button";
import type { DemoAction, DemoActions } from "@/components/leaseting/demo-stage";
import { cn } from "@/lib/utils";

/** Stands in when the runtime's own chunk cannot be downloaded. */
function StageUnavailable({ onFail }: { onFail: () => void }) {
  useEffect(onFail, [onFail]);
  return null;
}

// The Rive runtime is over a megabyte of WebAssembly, so it is only requested
// once the demo is about to be scrolled to.
const DemoStage = dynamic(
  () =>
    import("./demo-stage")
      .then((mod) => mod.DemoStage)
      .catch(() => StageUnavailable),
  { ssr: false },
);

/** False on the server and until hydration, then live. */
function useMedia(query: string) {
  return useSyncExternalStore(
    (onChange) => {
      const media = window.matchMedia(query);
      media.addEventListener("change", onChange);
      return () => media.removeEventListener("change", onChange);
    },
    () => window.matchMedia(query).matches,
    () => false,
  );
}

type Step = { text: string; button: string; action: DemoAction; ready?: boolean };

const owed: Step = {
  text: "Unit 3F owes ₱18,500. Open it on the plan.",
  button: "Open unit 3F",
  action: "selectUnit",
};
const paid: Step = {
  text: "Unit 3F is paid, and Kit dances. Kit does that for every payment.",
  button: "Reset",
  action: "reset",
};

/** What to say and offer for each `state` the Rive file reports. */
const steps: Record<string, Step> = {
  overdue: { ...owed, ready: true },
  resetting: owed,
  card_open: {
    text: "The rent came in by GCash. Record it.",
    button: "Record payment",
    action: "recordPayment",
    ready: true,
  },
  celebrating: paid,
  paid: { ...paid, ready: true },
};

/**
 * The Rive floor plan, with a strip under it that says what to do next. The
 * strip's button drives the same view model as the canvas, which is how the demo
 * works from a keyboard or a screen reader.
 *
 * A still of the opening frame is always underneath. It is what shows while the
 * runtime loads, when WebGL is missing, and for a visitor who prefers reduced
 * motion until they start the demo themselves.
 */
export function LeasetingDemo({ className }: { className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const near = useInView(ref, { once: true, margin: "400px 0px" });
  const wide = useMedia("(min-width: 768px)");
  const reduceMotion = useMedia("(prefers-reduced-motion: reduce)");
  const [started, setStarted] = useState(false);
  const [failed, setFailed] = useState(false);
  const [state, setState] = useState<string | null>(null);
  const actionsRef = useRef<DemoActions | null>(null);
  const onFail = useCallback(() => setFailed(true), []);

  const waiting = reduceMotion && !started && !failed;
  const running = near && !waiting && !failed;
  const step = (running && state && steps[state]) || owed;

  let text = step.text;
  if (failed) text = "This device can't run the live demo, so this is a picture of it.";
  if (waiting) text = "This demo is animated. It starts when you press the button.";

  return (
    <div
      ref={ref}
      role="group"
      aria-label={demo.label}
      className={cn(
        "mx-auto max-w-[30rem] overflow-hidden rounded-sm border border-ruling bg-white md:max-w-none",
        className,
      )}
    >
      {/* The box takes each artboard's own ratio, so neither is letterboxed. */}
      <div className="relative aspect-720/1056 md:aspect-1120/672">
        <Image
          src={demo.still.mobile}
          alt={demo.still.alt}
          fill
          quality={90}
          sizes="(min-width: 520px) 480px, 92vw"
          className="md:hidden"
        />
        <Image
          src={demo.still.desktop}
          alt={demo.still.alt}
          fill
          quality={90}
          sizes="(min-width: 1152px) 1088px, 92vw"
          className="hidden md:block"
        />
        {running && (
          <DemoStage
            key={wide ? "Desktop" : "Mobile"}
            artboard={wide ? "Desktop" : "Mobile"}
            actionsRef={actionsRef}
            onState={setState}
            onFail={onFail}
          />
        )}
      </div>

      <div className="flex min-h-19 flex-wrap items-center justify-between gap-x-6 gap-y-3 border-t border-ruling px-5 py-4">
        <p aria-live="polite" className="text-base text-ink">
          {text}
        </p>
        {!failed && (
          <Button
            variant="secondary"
            size="md"
            // aria-disabled, not disabled: a disabled button drops keyboard
            // focus in the middle of the flow.
            aria-disabled={!waiting && !(running && step.ready)}
            className="aria-disabled:cursor-default aria-disabled:opacity-50"
            onClick={() => {
              if (waiting) setStarted(true);
              else if (step.ready) actionsRef.current?.[step.action]();
            }}
          >
            {waiting ? "Start the demo" : step.button}
          </Button>
        )}
      </div>
    </div>
  );
}
