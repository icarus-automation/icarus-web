"use client";

import { useEffect, useState, type RefObject } from "react";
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

export type Artboard = "Desktop" | "Mobile";
export type DemoAction = "selectUnit" | "recordPayment" | "reset";
export type DemoActions = Record<DemoAction, () => void>;

type StageProps = {
  artboard: Artboard;
  /** Filled in while the file is running, so buttons outside it can drive it. */
  actionsRef: RefObject<DemoActions | null>;
  /** The file's own `state`: overdue, card_open, celebrating, paid, resetting. */
  onState: (state: string) => void;
  onFail: () => void;
};

function hasWebGL2() {
  try {
    const gl = document.createElement("canvas").getContext("webgl2");
    gl?.getExtension("WEBGL_lose_context")?.loseContext();
    return gl !== null;
  } catch {
    return false;
  }
}

/** Checked first, because the runtime throws where WebGL2 is missing. */
export function DemoStage(props: StageProps) {
  const [supported] = useState(hasWebGL2);
  const { onFail } = props;
  useEffect(() => {
    if (!supported) onFail();
  }, [supported, onFail]);
  return supported ? <DemoCanvas {...props} /> : null;
}

function DemoCanvas({ artboard, actionsRef, onState, onFail }: StageProps) {
  const { rive, RiveComponent } = useRive({
    src: "/rive/leaseting-demo.riv",
    artboard,
    stateMachine: "LeasetingDemo",
    autoplay: true,
    autoBind: true,
    // Without this Rive blocks a swipe that starts on the demo from scrolling.
    isTouchScrollEnabled: true,
    onLoadError: onFail,
  });
  const demo = rive?.viewModelInstance ?? null;
  const { value: state } = useViewModelInstanceString("state", demo);
  const { value: cursor } = useViewModelInstanceString("cursor", demo);
  const { trigger: selectUnit } = useViewModelInstanceTrigger("selectUnit", demo);
  const { trigger: recordPayment } = useViewModelInstanceTrigger("recordPayment", demo);
  const { trigger: reset } = useViewModelInstanceTrigger("reset", demo);

  useEffect(() => {
    actionsRef.current = { selectUnit, recordPayment, reset };
    return () => {
      actionsRef.current = null;
    };
  }, [actionsRef, selectUnit, recordPayment, reset]);

  useEffect(() => {
    if (state) onState(state);
  }, [state, onState]);

  return (
    // Rive reacts to touchstart, so scrolling past the demo would open the unit.
    // Touch events are stopped here. Rive uses the mouse events instead, which a
    // browser sends after a tap and never after a scroll.
    <div
      aria-hidden
      onTouchStartCapture={(event) => event.stopPropagation()}
      onTouchEndCapture={(event) => event.stopPropagation()}
      style={{ cursor: cursor === "pointer" ? "pointer" : "default" }}
      className={cn(
        "absolute inset-0 touch-manipulation transition-opacity duration-300",
        !demo && "opacity-0",
      )}
    >
      <RiveComponent className="size-full" />
    </div>
  );
}
