"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowRight } from "lucide-react";
import {
  RuntimeLoader,
  useRive,
  useViewModelInstanceString,
  useViewModelInstanceTrigger,
} from "@rive-app/react-webgl2";
import { cn } from "@/lib/utils";

// Served from our own build instead of the runtime's default, a public CDN.
RuntimeLoader.setWasmUrl(
  new URL("@rive-app/webgl2/rive.wasm", import.meta.url).href,
);

const ENDPOINT = "/api/useless-box";
const FLUSH_MS = 1500;
const MAX_DELTA = 50;
const SEEN_KEY = "icarus:useless-box:seen";

/** The global count, or null when it could not be read or recorded. */
async function request(init?: RequestInit): Promise<number | null> {
  try {
    const res = await fetch(ENDPOINT, { cache: "no-store", ...init });
    return res.ok ? (await res.json()).count : null;
  } catch {
    return null;
  }
}

/** Shows every flip at once and sends them on in batches. */
function useFlipCount() {
  const [count, setCount] = useState<number | null>(null);
  const pending = useRef(0);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  // Never lets the number go down: a reply can be older than what is on screen.
  function sync(total: number | null) {
    const next = (total ?? 0) + pending.current;
    setCount((shown) => Math.max(shown ?? 0, next));
  }

  async function flush() {
    clearTimeout(timer.current);
    timer.current = undefined;
    const delta = Math.min(pending.current, MAX_DELTA);
    if (delta === 0) return;

    pending.current -= delta;
    const total = await request({
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ delta }),
      // Lets the last batch finish after the tab is closed.
      keepalive: true,
    });
    // Not recorded, so it goes back in the queue and leaves with the next flip.
    if (total === null) pending.current += delta;
    sync(total);
  }

  function increment() {
    pending.current += 1;
    setCount((shown) => (shown === null ? null : shown + 1));
    timer.current ??= setTimeout(flush, FLUSH_MS);
  }

  useEffect(() => {
    request().then(sync);

    const onHide = () => {
      if (document.visibilityState === "hidden") flush();
    };
    document.addEventListener("visibilitychange", onHide);
    window.addEventListener("pagehide", flush);
    return () => {
      document.removeEventListener("visibilitychange", onHide);
      window.removeEventListener("pagehide", flush);
      flush();
    };
    // Everything these close over is a ref or a state setter.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return { count, increment };
}

export function UselessBoxStage() {
  const { count, increment } = useFlipCount();
  const [seen, setSeen] = useState(() => {
    try {
      return localStorage.getItem(SEEN_KEY) !== null;
    } catch {
      return false;
    }
  });

  const { rive, RiveComponent } = useRive({
    src: "/rive/useless-box.riv",
    artboard: "The Automation Useless Box",
    stateMachine: "Switch",
    autoplay: true,
    autoBind: true,
    // Without this Rive blocks a swipe that starts on the box from scrolling.
    isTouchScrollEnabled: true,
  });
  const box = rive?.viewModelInstance ?? null;
  const { value: cursor } = useViewModelInstanceString("cursor", box);
  const { trigger: flip } = useViewModelInstanceTrigger("flip", box);
  // Counted here and nowhere else. The box drops requests made mid-cycle, so a
  // click or a `flip` is only a request; `flipped` is the one that was accepted.
  useViewModelInstanceTrigger("flipped", box, {
    onTrigger: () => {
      increment();
      setSeen(true);
      try {
        localStorage.setItem(SEEN_KEY, "1");
      } catch {
        // Storage is blocked. The cue comes back next visit, nothing else.
      }
    },
  });

  return (
    <div
      className={cn(
        "grid h-full grid-cols-[1fr_auto_1fr] items-end font-mono text-xs text-ink-mid transition-opacity duration-500 sm:gap-4 sm:text-sm",
        !rive && "opacity-0",
      )}
    >
      <p
        aria-hidden
        className={cn(
          "flex items-center justify-end gap-2 pb-5 whitespace-nowrap transition-opacity duration-700 sm:pb-9",
          seen && "opacity-0",
        )}
      >
        flip it
        <ArrowRight className="hidden size-3.5 sm:block" />
      </p>

      {/* The pointer is Rive's: its listeners know the casing from the empty
          artboard around it. This only answers clicks with no pointer behind
          them (detail 0), which is Enter, Space and assistive technology.

          Rive flips on touchstart, so a thumb scrolling past would set it off.
          Its touches are held back, and the mouse events a browser sends after a
          real tap, and never after a scroll, do the work instead. */}
      <button
        type="button"
        aria-label="Flip the switch"
        onClick={(event) => {
          if (event.detail === 0) flip();
        }}
        onTouchStartCapture={(event) => event.stopPropagation()}
        onTouchEndCapture={(event) => event.stopPropagation()}
        style={{ cursor: cursor === "pointer" ? "pointer" : "default" }}
        className="aspect-760/560 h-full touch-manipulation overflow-hidden rounded-sm focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-blueprint-deep"
      >
        {/* The artboard leaves 8% clear under the feet. Dropping it by that much
            stands the box on the edge of the ink band below. */}
        <RiveComponent className="size-full translate-y-[8%]" />
      </button>

      <p
        className={cn(
          "flex flex-col pb-3 tabular-nums transition-opacity duration-500 sm:flex-row sm:gap-[1ch] sm:pb-9",
          count === null && "opacity-0",
        )}
      >
        <span>{(count ?? 0).toLocaleString("en-PH")}</span>{" "}
        <span>{count === 1 ? "flip" : "flips"}</span>
      </p>
    </div>
  );
}
