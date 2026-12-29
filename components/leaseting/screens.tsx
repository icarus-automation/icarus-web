"use client";

import { useRef } from "react";
import Image from "next/image";
import {
  cubicBezier,
  motion,
  useScroll,
  useTransform,
  type MotionStyle,
  type MotionValue,
} from "motion/react";
import {
  PHONE_H,
  PHONE_W,
  SCREEN_H,
  SCREEN_W,
  TERMINAL_H,
  TERMINAL_W,
  leaseting,
  leasetingScreens as content,
  type LeasetingScreen,
} from "@/content/leaseting";
import { PhoneFrame } from "@/components/leaseting/phone";
import { cn } from "@/lib/utils";

/**
 * Where a screen ends up. The final layout is plain CSS, and scrolling only
 * plays a transform that starts behind the floor plan and finishes at none. So
 * reduced motion shows the finished spread by dropping the transform.
 *
 * `x` and `y` run from the middle of the stage to the middle of the screen. `x`
 * is in percent of the stage width, `y` in `--v` and `w` in `--u`, which are 1%
 * of its height and width until the window gets very tall or very wide.
 */
type Place = {
  x: number;
  y: number;
  w: number;
  /** Resting angle, in degrees. */
  tilt: number;
  /** The part of the scroll this screen travels in, 0 to 1. */
  leaves: [number, number];
  /** Size it starts at. The lower it is, the nearer the screen seems to come. */
  from: number;
  /** Which end of the window bar the label is on: the end nearest the plan. */
  label?: "start" | "end";
  /** The side that goes out of focus. Left out for the screens in front. */
  softens?: "left" | "right" | "bottom";
  className: string;
};

const places: Record<LeasetingScreen["id"], Place> = {
  kit: {
    x: -41.5, y: -28, w: 34, tilt: -4, leaves: [0.04, 0.58], from: 0.94,
    label: "end", softens: "left", className: "lg:z-1",
  },
  ledger: {
    x: 42, y: -26, w: 36, tilt: 3, leaves: [0.06, 0.56], from: 0.9,
    label: "start", softens: "right", className: "lg:z-2",
  },
  parking: {
    x: -43.5, y: 9, w: 33, tilt: 3, leaves: [0.1, 0.6], from: 0.94,
    label: "end", softens: "left", className: "lg:z-1",
  },
  dashboard: {
    x: -7.5, y: 49, w: 34, tilt: 1.5, leaves: [0.16, 0.66], from: 0.94,
    label: "start", softens: "bottom", className: "lg:z-1",
  },
  terminal: {
    x: 41.5, y: 2.5, w: 11, tilt: 6, leaves: [0.13, 0.67], from: 0.8,
    className: "lg:z-6",
  },
  drawer: {
    x: 28, y: 33.5, w: 36, tilt: -2.5, leaves: [0.16, 0.7], from: 0.86,
    label: "end", className: "lg:z-7",
  },
  residence: {
    x: -32, y: 27, w: 11.5, tilt: -5, leaves: [0.2, 0.7], from: 0.74,
    className: "lg:z-9",
  },
};

/**
 * For a blurred copy over the sharp one, masked so the blur only builds toward
 * the edge of the window. It never changes, so it is painted once.
 */
const softened = {
  left: "blur-[3px] mask-r-from-25% mask-r-to-60%",
  right: "blur-[3px] mask-l-from-25% mask-l-to-60%",
  bottom: "blur-[3px] mask-t-from-50% mask-t-to-85%",
};

/**
 * Three of the screens belong to rooms on this very plan, so a leader line runs
 * from the room to what its tenant owes. `room` is a point on the floor plan
 * capture and `lands` one on the other screen, both 0 to 1.
 */
const leaders = [
  { unit: "104", to: "ledger", room: [0.7026, 0.371], lands: [0.32, 0.155] },
  { unit: "105", to: "residence", room: [0.2318, 0.734], lands: [0.72, 0.235] },
  { unit: "107", to: "drawer", room: [0.5865, 0.734], lands: [0.795, 0.262] },
] as const;

/** The plan's size once everything is out, and how far it moves up, in `--v`. */
const PLAN_SCALE = 0.68;
const PLAN_LIFT = 3.5;
/** The middle of the plan sits this many rem low, to leave room for the heading. */
const PLAN_DROP = 3.25;
/** Height of a window bar, in rem. */
const PLAN_BAR = 2.25;
const BAR = 1.75;

const RATIO = SCREEN_H / SCREEN_W;
const PHONE_RATIO = PHONE_H / PHONE_W;

const settle = cubicBezier(0.25, 0.5, 0.35, 1);
const swing = cubicBezier(0.5, 0.05, 0.4, 1);

/**
 * Fades in between two points of the scroll. Motion hands opacity to the
 * browser's own scroll timeline, and that fades back out after the last keyframe
 * unless there is one at 1. The one at 0 is there for the same reason.
 */
function useFadeIn(progress: MotionValue<number>, from: number, to: number) {
  return useTransform(progress, [0, from, to, 1], [0, 0, 1, 1]);
}

/** Position, length, and angle of a leader line, worked out by the browser. */
function leaderGeometry({ to, room, lands }: (typeof leaders)[number]) {
  const place = places[to];
  const phone = to === "residence";
  const turn = (place.tilt * Math.PI) / 180;
  const [sin, cos] = [Math.sin(turn), Math.cos(turn)];

  const across = (lands[0] - 0.5) * place.w;
  const down = (lands[1] - 0.5) * place.w * (phone ? PHONE_RATIO : RATIO);
  const bar = phone ? 0 : BAR / 2;

  const x1 = `var(--plan-w) * ${(room[0] - 0.5) * PLAN_SCALE}`;
  const y1 = `var(--plan-w) * ${(room[1] - 0.5) * RATIO * PLAN_SCALE} + ${PLAN_DROP + (PLAN_BAR / 2) * PLAN_SCALE}rem - var(--v) * ${PLAN_LIFT}`;
  const x2 = `${place.x}cqw + var(--u) * ${across * cos - down * sin} - ${bar * sin}rem`;
  const y2 = `var(--v) * ${place.y} + var(--u) * ${across * sin + down * cos} + ${bar * cos}rem`;
  const dx = `(${x2}) - (${x1})`;
  const dy = `(${y2}) - (${y1})`;

  return {
    start: { left: `calc(50% + ${x1})`, top: `calc(50% + ${y1})` },
    line: { width: `hypot(${dx}, ${dy})`, rotate: `atan2(${dy}, ${dx})` },
  };
}

function Leader({
  progress,
  index,
}: {
  progress: MotionValue<number>;
  index: number;
}) {
  const { start, line } = leaderGeometry(leaders[index]);
  const from = 0.66 + index * 0.03;
  const unit = useFadeIn(progress, from - 0.04, from);
  const scaleX = useTransform(progress, [from, from + 0.12], [0, 1], { ease: settle });
  const dot = useFadeIn(progress, from + 0.08, from + 0.12);

  return (
    <>
      <span className="absolute h-0 origin-left" style={{ ...start, ...line }}>
        <motion.span
          style={{ scaleX }}
          className="absolute inset-x-0 -top-px h-0.5 origin-left bg-blueprint-deep ring-1 ring-white/80 motion-reduce:transform-none!"
        />
        <motion.span
          style={{ opacity: dot }}
          className="absolute top-0 left-full size-2.5 -translate-1/2 rounded-full bg-blueprint-deep ring-2 ring-white motion-reduce:opacity-100!"
        />
      </span>
      <motion.span
        style={{ ...start, opacity: unit }}
        className="absolute -translate-1/2 rounded-sm bg-blueprint-deep px-2 py-1.5 font-mono text-xs leading-none font-medium text-white ring-2 ring-white motion-reduce:opacity-100!"
      >
        {leaders[index].unit}
      </motion.span>
    </>
  );
}

function Screen({
  screen,
  progress,
}: {
  screen: LeasetingScreen;
  progress: MotionValue<number>;
}) {
  const place = places[screen.id];

  // Sideways first, then up or down, so a screen comes out in an arc and is clear
  // of the heading before it rises past it.
  const [leaves, lands] = place.leaves;
  const turns = leaves + (lands - leaves) * 0.42;
  const across = useTransform(progress, [leaves, lands], [0, 1], { ease: settle });
  const down = useTransform(progress, [turns, lands], [0, 1], { ease: swing });
  const x = useTransform(across, (t) => `${(t - 1) * place.x}cqw`);
  const y = useTransform(down, (t) => `calc(var(--v) * ${(t - 1) * place.y})`);
  const rotate = useTransform(down, [0, 1], [0, place.tilt]);
  const scale = useTransform(across, [0, 1], [place.from, 1]);

  const label = (
    <span className="text-xs leading-tight font-medium whitespace-pre text-ink">
      {screen.label}
    </span>
  );

  const capture = (alt: string, className?: string) => (
    <Image
      src={screen.src}
      alt={alt}
      width={SCREEN_W}
      height={SCREEN_H}
      // Next re-encodes at 75 by default, which blurs 1px strokes and small text.
      quality={90}
      sizes="38vw"
      className={cn("h-auto w-full", className)}
    />
  );

  return (
    <motion.li
      style={
        {
          x,
          y,
          rotate,
          scale,
          "--x": `${place.x}cqw`,
          "--y": `calc(var(--v) * ${place.y})`,
          "--w": place.w,
          "--tilt": `${place.tilt}deg`,
        } as MotionStyle
      }
      className={cn(
        "lg:absolute lg:top-[calc(50%+var(--y))] lg:left-[calc(50%+var(--x))] lg:w-[calc(var(--u)*var(--w))] lg:-translate-1/2 lg:will-change-transform lg:motion-reduce:[transform:rotate(var(--tilt))]!",
        place.className,
      )}
    >
      {screen.kind !== "window" ? (
        <>
          <p
            className={cn(
              "mb-2.5 flex justify-center text-center lg:absolute lg:bottom-full lg:mb-2 lg:rounded-sm lg:bg-white lg:px-2.5 lg:py-1.5 lg:ring-1 lg:ring-ink/12",
              screen.kind === "terminal"
                ? "lg:left-1/2 lg:-translate-x-1/2"
                : "lg:right-0",
            )}
          >
            {label}
          </p>
          {screen.kind === "phone" ? (
            <PhoneFrame src={screen.src} alt={screen.alt} />
          ) : (
            <Image
              src={screen.src}
              alt={screen.alt}
              width={TERMINAL_W}
              height={TERMINAL_H}
              quality={90}
              sizes="220px"
              className="h-auto w-full"
            />
          )}
        </>
      ) : (
        <div className="overflow-hidden rounded-sm bg-white shadow-[0_28px_60px_-28px_rgb(10_27_46/0.4)] ring-1 ring-ink/12">
          <div
            className={cn(
              "flex h-7 items-center justify-between border-b border-ruling px-3",
              place.label === "end" && "lg:flex-row-reverse",
            )}
          >
            {label}
            <span aria-hidden className="flex gap-1">
              {[0, 1, 2].map((dot) => (
                <span key={dot} className="size-1.5 rounded-full bg-ink/15" />
              ))}
            </span>
          </div>
          <div className="relative">
            {capture(screen.alt)}
            {place.softens &&
              capture("", cn("absolute inset-0", softened[place.softens]))}
          </div>
        </div>
      )}
    </motion.li>
  );
}

/** The floor plan in its own window, whole. */
function Plan({ shrink }: { shrink: MotionValue<number> }) {
  const scale = useTransform(shrink, [0, 1], [1, PLAN_SCALE]);
  const y = useTransform(shrink, (t) => `calc(var(--v) * ${-PLAN_LIFT * t})`);

  return (
    <motion.div
      style={{ scale, y }}
      className="mx-5 mt-8 overflow-hidden rounded-sm bg-white shadow-[0_40px_80px_-40px_rgb(10_27_46/0.45)] ring-1 ring-ink/12 max-lg:transform-none! sm:mx-8 lg:absolute lg:top-[calc(50%+3.25rem)] lg:left-1/2 lg:z-10 lg:m-0 lg:w-(--plan-w) lg:-translate-1/2 lg:will-change-transform lg:motion-reduce:[transform:translateY(calc(var(--v)*-3.5))_scale(0.68)]!"
    >
      <div className="flex h-9 items-center justify-between border-b border-ruling px-4">
        <span className="flex items-center gap-2 text-sm font-semibold text-ink">
          <Image src={leaseting.logo} alt="" width={20} height={20} className="size-5" />
          {leaseting.name}
        </span>
        {/* Paid, overdue, and vacant. */}
        <span aria-hidden className="flex gap-1.5">
          <span className="size-2.5 rounded-full bg-[#17805a]" />
          <span className="size-2.5 rounded-full bg-[#d3304a]" />
          <span className="size-2.5 rounded-full bg-blueprint" />
        </span>
      </div>
      <Image
        src={content.plan.src}
        alt={content.plan.alt}
        width={SCREEN_W}
        height={SCREEN_H}
        quality={90}
        sizes="(min-width: 1152px) 1088px, 94vw"
        className="h-auto w-full"
      />
    </motion.div>
  );
}

/**
 * The floor plan stays in the middle while the other screens spread out from
 * behind it. From 1024px the stage pins and scrolling drives the spread. Below
 * that nothing moves, and the section is the heading and the floor plan only.
 *
 * This is the only section that leaves the page container. The stage clips what
 * runs past the window, so the page never scrolls sideways.
 */
export function LeasetingScreens() {
  const track = useRef<HTMLElement>(null);
  const { scrollYProgress: progress } = useScroll({
    target: track,
    offset: ["start start", "end end"],
  });
  const wash = useFadeIn(progress, 0.05, 0.6);
  const shrink = useTransform(progress, [0.04, 0.62], [0, 1], { ease: swing });
  // Keeps the heading the same distance above the plan while that shrinks.
  const follow = useTransform(
    shrink,
    (t) => `calc(var(--plan-h) * ${((1 - PLAN_SCALE) / 2) * t} - var(--v) * ${PLAN_LIFT * t})`,
  );

  return (
    <section
      ref={track}
      className="py-16 lg:h-[260svh] lg:py-0 lg:motion-reduce:h-auto"
    >
      <div className="lg:sticky lg:top-0 lg:h-svh lg:overflow-clip lg:pt-18 lg:motion-reduce:static">
        {/* --plan-w is the container's width, or less in a smaller window so the
            whole plan and the heading fit. --plan-h adds the window bar. */}
        <div className="relative lg:h-full lg:[--plan-h:calc(var(--plan-w)*0.5583+2.25rem)] lg:[--plan-w:min(68rem,76cqw,(100cqh-12rem)*1.791)] lg:[--u:min(1cqw,1.74cqh)] lg:[--v:min(1cqh,0.7cqw)] lg:[container-type:size]">
          <motion.div
            aria-hidden
            style={{ opacity: wash }}
            className="leaseting-wash absolute inset-x-0 -top-18 bottom-0 max-lg:hidden motion-reduce:opacity-100!"
          />

          <motion.div
            style={{ y: follow }}
            className="px-5 max-lg:transform-none! sm:px-8 lg:absolute lg:inset-x-0 lg:bottom-[calc(50%-3.25rem+var(--plan-h)/2+1.25rem)] lg:z-9 lg:text-center lg:motion-reduce:[transform:translateY(calc(var(--plan-h)*0.16-var(--v)*3.5))]!"
          >
            <h2 className="font-display text-3xl leading-tight text-balance text-ink sm:text-4xl lg:text-[min(2.75rem,var(--u)*2.95)]">
              {content.title}{" "}
              <span className="text-blueprint-deep">{content.accent}</span>
            </h2>
            <p className="mt-3 text-sm text-ink-mid lg:mt-2">{content.note}</p>
          </motion.div>

          <Plan shrink={shrink} />

          <ul className="absolute inset-0 max-lg:hidden">
            {content.screens.map((screen) => (
              <Screen key={screen.id} screen={screen} progress={progress} />
            ))}
          </ul>

          {/* Fades the far screens into the page at the edges of the window. */}
          <div aria-hidden className="pointer-events-none absolute inset-0 max-lg:hidden">
            <div className="absolute inset-y-0 left-0 z-5 w-[9cqw] bg-linear-to-r from-folio" />
            <div className="absolute inset-y-0 right-0 z-5 w-[9cqw] bg-linear-to-l from-folio" />
            <div className="absolute inset-x-0 bottom-0 z-8 h-[8cqh] bg-linear-to-t from-folio" />
          </div>

          <div aria-hidden className="pointer-events-none absolute inset-0 z-20 max-lg:hidden">
            {leaders.map((leader, i) => (
              <Leader key={leader.unit} progress={progress} index={i} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
