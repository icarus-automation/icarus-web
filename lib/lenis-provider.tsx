"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import { MotionConfig } from "motion/react";

export function LenisProvider({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const lenis = new Lenis({ lerp: 0.12, anchors: true, autoRaf: true });
    return () => lenis.destroy();
  }, []);

  // CSS animations are covered in globals.css. Motion runs in script, so it needs
  // this to drop slides and height changes for reduced-motion visitors.
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
