"use client";

import { motion, type Variants } from "motion/react";
import { cn } from "@/lib/utils";

export type ProcessPhase = "Understand" | "Build" | "Launch" | "Support";

const longCurve = [0.16, 1, 0.3, 1] as const;

/**
 * Four drawings, one idea each, and deliberately not four variations of one
 * kit: scattered parts under a measuring span, loose parts resolving into a
 * single outline, a route crossing a gate, and a line that keeps running and
 * gets touched. They differ in composition as well as in path data, which is
 * what stops a reader treating them as wallpaper. If a fifth is ever added it
 * needs its own compositional idea, not another diagonal on a baseline.
 *
 * Three tones, no more: the subject is drawn in `line`, drafting construction
 * in `quiet`, and exactly one accent gesture per drawing carries the thing
 * Icarus actually does in that phase. Cerulean is state, so it marks the work,
 * never the furniture.
 *
 * No `vector-effect: non-scaling-stroke` here, and do not add it back. Framer
 * draws these by setting `pathLength="1"` with `stroke-dasharray: 1 1`, but a
 * non-scaling stroke makes the browser resolve that dash in rendered pixels
 * while the normalisation stays in user units. Wherever the cell renders wider
 * than the 240-unit viewBox, which is every one-column phone layout, the dash
 * falls short and the tail of each path never paints: closed shapes lose the
 * side drawn by `Z`, open ones stop before their end. It reads as broken SVG
 * and it is invisible on a desktop cell, where the scale sits just under 1.
 * The strokes are in user units instead and scale with the drawing, which is
 * what an illustration should do; a hairline that must stay 1px is a border,
 * and borders are not drawn in here.
 */

const drawVariants: Variants = {
  hidden: { pathLength: 0, opacity: 0 },
  visible: (order: number = 0) => ({
    pathLength: 1,
    opacity: 1,
    transition: {
      pathLength: {
        duration: 0.9,
        delay: 0.08 + order * 0.07,
        ease: longCurve,
      },
      opacity: { duration: 0.2, delay: 0.08 + order * 0.07 },
    },
  }),
};

const markVariants: Variants = {
  hidden: { opacity: 0, scale: 0.45 },
  visible: (order: number = 0) => ({
    opacity: 1,
    scale: 1,
    transition: {
      duration: 0.45,
      delay: 0.42 + order * 0.06,
      ease: longCurve,
    },
  }),
};

type Tone = "line" | "quiet" | "accent";

// The band's whole ink vocabulary. See DESIGN.md, Process Flight Plan.
const toneClasses: Record<Tone, string> = {
  line: "text-white/70",
  quiet: "text-white/25",
  accent: "text-blueprint",
};

// User units, so they scale with the drawing. The cell runs 192px wide at the
// narrowest (four columns at lg) and 342px at the widest (one column on a large
// phone), a 1.78x swing, so these are chosen to keep the faintest stroke at or
// above 0.8 rendered px at the small end without the accent going heavy at the
// large end.
const toneWidths: Record<Tone, number> = {
  line: 1.35,
  quiet: 1,
  accent: 1.7,
};

function Trace({
  d,
  order = 0,
  tone = "line",
  className,
}: {
  d: string;
  order?: number;
  tone?: Tone;
  className?: string;
}) {
  return (
    <motion.path
      d={d}
      custom={order}
      variants={drawVariants}
      fill="none"
      stroke="currentColor"
      strokeWidth={toneWidths[tone]}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={cn(toneClasses[tone], className)}
    />
  );
}

function Node({
  cx,
  cy,
  r = 2.4,
  order = 0,
  accent = false,
}: {
  cx: number;
  cy: number;
  r?: number;
  order?: number;
  accent?: boolean;
}) {
  return (
    <motion.circle
      cx={cx}
      cy={cy}
      r={r}
      custom={order}
      variants={markVariants}
      fill="var(--color-ink)"
      stroke="currentColor"
      strokeWidth={accent ? 1.7 : 1.35}
      className={cn(
        "origin-center [transform-box:fill-box]",
        accent ? "text-blueprint" : "text-white/70",
      )}
    />
  );
}

/** What you already run, scattered, with one span measuring across all of it. */
function UnderstandDiagram() {
  return (
    <>
      <Trace d="M12 14H50V34H12Z" order={0} />
      <Trace d="M62 38H92V58H62Z" order={1} />
      <Trace d="M104 10H160V30H104Z" order={2} />
      <Trace d="M172 34H228V56H172Z" order={3} />

      <Trace d="M12 34V68M228 56V68" tone="quiet" order={4} />

      <Trace d="M12 66H228" tone="accent" order={5} />
      <Trace
        d="M12 60V72M228 60V72M17 63L12 66L17 69M223 63L228 66L223 69"
        tone="accent"
        order={6}
      />
    </>
  );
}

/** Loose parts on the left resolving into one closed outline on the right. */
function BuildDiagram() {
  return (
    <>
      <Trace d="M12 16H44V36H12Z" tone="quiet" order={0} />
      <Trace d="M12 44H44V66H12Z" tone="quiet" order={1} />
      <Trace d="M54 28H82V54H54Z" tone="quiet" order={2} />

      <Trace d="M94 41H120M115 36L120 41L115 46" tone="accent" order={3} />

      <Trace d="M136 14H228V68H136Z" order={4} />
      <Trace d="M174 14V68M136 41H174" tone="quiet" order={5} />
    </>
  );
}

/**
 * Flat, then live. The colour changes at a marked handover rather than at an
 * arbitrary point on the curve, so the split reads as a moment. An earlier
 * version bracketed it with gate posts; at this size they read as a stray
 * line through the route, and a mark that does not read is furniture.
 */
function LaunchDiagram() {
  return (
    <>
      <Trace d="M14 62C46 62 78 54 120 39" order={0} />
      <Trace d="M120 39C162 26 188 20 222 14" tone="accent" order={1} />

      <Node cx={120} cy={39} r={2.4} order={0} />
      <Node cx={222} cy={14} r={3.2} order={1} accent />
    </>
  );
}

/**
 * It runs, and changes leave the line and fold back into it. Not a ruled
 * baseline with ticks: that is the idiom the other three were stripped of,
 * and it would put the same drawing on the band twice. The arcs carry the
 * drawing's vertical weight, so they have to reach the same height the other
 * three fill or the cell reads half empty.
 */
function SupportDiagram() {
  return (
    <>
      <Trace d="M14 60H226" order={0} />
      <Trace d="M68 60C78 18 124 18 134 60" tone="accent" order={1} />
      <Trace d="M160 60C168 30 204 30 212 60" tone="quiet" order={2} />

      <Node cx={68} cy={60} r={2.2} order={0} />
      <Node cx={134} cy={60} r={3} order={1} accent />
    </>
  );
}

export function ProcessDiagram({
  phase,
  reduceMotion,
}: {
  phase: ProcessPhase;
  reduceMotion: boolean;
}) {
  return (
    <motion.svg
      viewBox="0 0 240 80"
      aria-hidden="true"
      initial={reduceMotion ? "visible" : "hidden"}
      whileInView="visible"
      // Matches the cell's own Reveal viewport, so the two triggers resolve at
      // the same scroll position rather than racing each other.
      viewport={{ once: true, margin: "-80px" }}
      className="h-full w-full overflow-visible"
    >
      {phase === "Understand" && <UnderstandDiagram />}
      {phase === "Build" && <BuildDiagram />}
      {phase === "Launch" && <LaunchDiagram />}
      {phase === "Support" && <SupportDiagram />}
    </motion.svg>
  );
}
