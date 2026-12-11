"use client";

import { useCallback, useLayoutEffect, useRef, type CSSProperties } from "react";
import { BOXES } from "@/src/data/boxes";
import { createController, type Controller } from "@/src/lib/animation-controller";
import { attachPointerTilt } from "@/src/lib/pointer-tilt";
import Box from "./Box";
import Claw from "./Claw";
import Navigation from "./Navigation";

/**
 * Root of the portfolio scene. The markup mirrors the original <main class="stage"> exactly, in the
 * same order. The animation controller only touches the DOM; React renders static markup and never
 * re-renders the scene. Clicks are forwarded to the controller's queue. The pointer tilt is a separate
 * listener set that only touches each box's .lift custom properties.
 */
export default function Portfolio() {
  const stageRef = useRef<HTMLElement | null>(null);
  const controllerRef = useRef<Controller | null>(null);

  useLayoutEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    const controller = createController(stage);
    controllerRef.current = controller;
    const detachTilt = attachPointerTilt(stage);
    return () => {
      detachTilt();
      controller.destroy();
      if (controllerRef.current === controller) controllerRef.current = null;
    };
  }, []);

  const select = useCallback((index: number) => {
    controllerRef.current?.go(index);
  }, []);

  return (
    <main className="stage" id="stage" ref={stageRef}>
      <Navigation onSelect={select} />
      <div className="meta">
        ARCHANA’S BOXES · <b>7 BOXES OF BOLD IDEAS</b> · 2026
      </div>
      <div className="word" aria-hidden="true">
        {"PORTFOLIO".split("").map((ch, i) => (
          <span className="l" key={i} style={{ "--i": i } as CSSProperties}>
            {ch}
          </span>
        ))}
      </div>
      <div id="boxes">
        {BOXES.map((box, index) => (
          <Box key={index} box={box} index={index} onSelect={select} />
        ))}
      </div>
      <Claw />
      <div className="pill">
        PICK A BOX <span className="arrow" aria-hidden="true">↓</span>
      </div>
    </main>
  );
}
