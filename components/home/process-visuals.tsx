import {
  Check,
  FileSpreadsheet,
  type LucideIcon,
  Mail,
  MessageSquare,
  NotebookPen,
  Printer,
  ReceiptText,
  Users,
  Workflow,
} from "lucide-react";
import type { processSteps } from "@/content/site";
import { cn } from "@/lib/utils";

type ProcessPhase = (typeof processSteps)[number]["phase"];

/** One fragment of interface. Opaque, because the fragments overlap. */
const panel =
  "rounded-sm border border-blueprint/30 bg-[color-mix(in_srgb,var(--color-blueprint-pressed)_38%,var(--color-ink))]";

/**
 * The box every visual is drawn in. `children` fade toward the edges. `front`
 * does not, and holds the one thing the card is about.
 *
 * Both layers are the same fixed 320x176 scene centred on the card, so positions
 * match between them. The narrowest card is 231px, at the start of the
 * four-column layout, so anything sharp stays within 110px of the centre.
 */
function Stage({
  children,
  front,
}: {
  children: React.ReactNode;
  front?: React.ReactNode;
}) {
  const scene = "absolute top-1/2 left-1/2 h-44 w-80 -translate-1/2";
  return (
    <div aria-hidden className="relative h-44 overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgb(0_116_194/0.32),transparent_68%)]" />
      <div className="absolute inset-0 mask-[radial-gradient(ellipse_62%_56%_at_center,#000_42%,transparent)]">
        <div className={scene}>{children}</div>
      </div>
      {front && <div className={scene}>{front}</div>}
    </div>
  );
}

/** Stands in for a line of text. */
function Bar({ className }: { className?: string }) {
  return (
    <span className={cn("block h-1.5 rounded-sm bg-white/15", className)} />
  );
}

function ToolCard({
  icon: Icon,
  name,
  className,
}: {
  icon: LucideIcon;
  name: string;
  className?: string;
}) {
  return (
    <div className={cn(panel, "absolute w-28 p-2.5", className)}>
      <p className="flex items-center gap-1.5 text-xs font-medium whitespace-nowrap text-white/80">
        <Icon className="size-3.5 shrink-0 text-blueprint" strokeWidth={1.75} />
        {name}
      </p>
      <Bar className="mt-2.5 w-full" />
      <Bar className="mt-1.5 w-3/5" />
    </div>
  );
}

/** Tools lying around with nothing between them, and the slow one circled. */
function UnderstandVisual() {
  return (
    <Stage
      front={
        <>
          <ToolCard
            icon={NotebookPen}
            name="Paper log"
            className="top-14 left-27.5 w-25 border-blueprint/60"
          />
          <span className="absolute top-9 left-20 h-26 w-40 -rotate-6 rounded-[48%_52%_55%_45%/54%_47%_53%_46%] border-2 border-blueprint" />
        </>
      }
    >
      <ToolCard
        icon={MessageSquare}
        name="Messages"
        className="top-2 left-10 -rotate-6"
      />
      <ToolCard
        icon={FileSpreadsheet}
        name="Spreadsheet"
        className="top-2 left-42 rotate-6"
      />
      <ToolCard icon={Mail} name="Email" className="top-29 left-8 rotate-5" />
      <ToolCard
        icon={ReceiptText}
        name="Receipts"
        className="top-30 left-46 -rotate-4"
      />
    </Stage>
  );
}

/** The system taking shape, already signed off. */
function BuildVisual() {
  return (
    <Stage
      front={
        <span className="absolute top-5 right-13 flex items-center gap-1.5 rounded-sm bg-blueprint-deep px-2.5 py-1.5 text-xs font-semibold text-white shadow-[0_8px_20px_-6px_rgb(0_0_0/0.6)]">
          <Check className="size-3.5" strokeWidth={3} />
          Approved
        </span>
      }
    >
      <div
        className={cn(panel, "absolute top-5 left-20 h-32 w-52 opacity-45")}
      />
      <div className={cn(panel, "absolute top-9 left-14 h-32 w-52")}>
        <p className="flex h-8 items-center gap-1.5 border-b border-blueprint/25 px-2.5 text-xs font-medium text-white/80">
          <Workflow className="size-3.5 text-blueprint" strokeWidth={1.75} />
          Your system
        </p>
        <div className="flex h-24">
          <div className="w-14 space-y-2 border-r border-blueprint/25 p-2.5">
            <Bar className="bg-blueprint" />
            <Bar />
            <Bar />
            <Bar className="w-2/3" />
          </div>
          <div className="flex-1 p-2.5">
            <div className="grid grid-cols-2 gap-2">
              <span className="h-8 rounded-sm bg-blueprint-deep/60" />
              <span className="h-8 rounded-sm bg-blueprint-pressed/70" />
            </div>
            <Bar className="mt-2.5" />
            <Bar className="mt-1.5 w-4/5" />
          </div>
        </div>
      </div>
    </Stage>
  );
}

function ToolTile({
  icon: Icon,
  className,
}: {
  icon: LucideIcon;
  className?: string;
}) {
  return (
    <span
      className={cn(
        panel,
        "absolute flex size-12 items-center justify-center text-white/80",
        className,
      )}
    >
      <Icon className="size-5" strokeWidth={1.5} />
    </span>
  );
}

/** The same kind of tools, now wired to one system that is switched on. */
function LaunchVisual() {
  return (
    <Stage
      front={
        <>
          <span className="absolute top-13 left-32 flex size-16 items-center justify-center rounded-sm bg-blueprint-deep text-white shadow-[0_0_32px_-4px_rgb(0_157_255/0.55)]">
            <Workflow className="size-7" strokeWidth={1.5} />
          </span>
          <span className="absolute top-32 left-1/2 flex -translate-x-1/2 items-center gap-2 text-xs font-semibold text-white">
            <span className="size-2 rounded-full bg-emerald-400 ring-4 ring-emerald-400/20" />
            Live
          </span>
        </>
      }
    >
      {/* Wires: a bracket on each side joins its two tiles, then one line in. */}
      <span className="absolute top-10 left-22 h-22 w-5 border-y border-r border-blueprint" />
      <span className="absolute top-21 left-27 w-5 border-t border-blueprint" />
      <span className="absolute top-10 right-22 h-22 w-5 border-y border-l border-blueprint" />
      <span className="absolute top-21 right-27 w-5 border-t border-blueprint" />

      <ToolTile icon={MessageSquare} className="top-4 left-10" />
      <ToolTile icon={FileSpreadsheet} className="top-26 left-10" />
      <ToolTile icon={Printer} className="top-4 right-10" />
      <ToolTile icon={Users} className="top-26 right-10" />
    </Stage>
  );
}

/** Bar heights in percent. A drawing, not a measurement, so it shows no figure. */
const week = [
  { day: "M", height: 46 },
  { day: "T", height: 62 },
  { day: "W", height: 54 },
  { day: "T", height: 74 },
  { day: "F", height: 68 },
  { day: "S", height: 84 },
  { day: "S", height: 100 },
];

/** Still running, still being watched. */
function SupportVisual() {
  return (
    <Stage>
      <div className={cn(panel, "absolute top-4 left-12 h-36 w-56 p-3")}>
        <p className="flex items-baseline justify-between text-xs">
          <span className="font-medium text-white">Activity</span>
          <span className="text-white/60">This week</span>
        </p>
        <div className="mt-3 flex h-24 gap-2">
          {week.map(({ day, height }, i) => (
            <span key={i} className="flex flex-1 flex-col items-center gap-1.5">
              <span className="flex w-full flex-1 items-end">
                <span
                  style={{ height: `${height}%` }}
                  className={cn(
                    "w-full rounded-t-sm",
                    i === week.length - 1
                      ? "bg-blueprint"
                      : "bg-blueprint-deep/75",
                  )}
                />
              </span>
              <span className="text-[11px] leading-none text-white/60">
                {day}
              </span>
            </span>
          ))}
        </div>
      </div>
    </Stage>
  );
}

export const processVisuals: Record<ProcessPhase, () => React.ReactNode> = {
  Understand: UnderstandVisual,
  Build: BuildVisual,
  Launch: LaunchVisual,
  Support: SupportVisual,
};
