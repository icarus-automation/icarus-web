"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";

/**
 * Kit, standing and breathing. A slow lean, nothing more — the character is
 * introducing itself in the hero and a figure that is perfectly still next to a
 * speech bubble reads as a sticker rather than as someone talking.
 *
 * The origin sits at the very bottom of the box, which is the tip of the key, so
 * the motion is a rock on a fixed foot rather than a spin about the middle. At
 * 2.2° that moves the head about 6px at the largest size: enough to notice out
 * of the corner of the eye, not enough to pull focus from the sentence beside
 * it. Six seconds a cycle for the same reason.
 *
 * Rotation only. No translate, no scale — The Light-Not-Altitude Rule is about
 * glows, but the principle it protects is the same one here: nothing in this
 * system lifts off the page.
 *
 * Its own client component so the panel around it stays server-rendered; this is
 * the only part of the hero aside that needs a runtime.
 */
export function KitIdle({
  src,
  alt,
  width,
  height,
  className,
}: {
  src: string;
  alt: string;
  width: number;
  height: number;
  className?: string;
}) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      className={cn("shrink-0", className)}
      style={{ transformOrigin: "50% 100%" }}
      animate={reduceMotion ? undefined : { rotate: [-2.2, 2.2, -2.2] }}
      transition={
        reduceMotion
          ? undefined
          : { duration: 6, repeat: Infinity, ease: "easeInOut" }
      }
    >
      <Image
        src={src}
        alt={alt}
        width={width}
        height={height}
        priority
        sizes="140px"
        className="h-full w-auto"
      />
    </motion.div>
  );
}
