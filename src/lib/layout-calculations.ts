import { PILE } from "@/src/data/boxes";

/**
 * Pure layout maths, ported 1:1 from the original `dims()`, `px()`, `rodFor()` and `cr()`.
 * No DOM access here. Keep the expressions identical to the original so the numbers match exactly.
 */

/** Original constant `RH`: rod length (px) while a box is held. */
export const RH = 84;

export interface Dims {
  sw: number; // stage width
  sh: number; // stage height
  ph: boolean; // phone mode (original: sw < 600)
  W: number; // box width in the pile
  H: number; // box height in the pile
  D: number; // box depth in the pile
  F: number; // scale factor when a box is held
}

/** Original `dims()`, with the stage size passed in instead of read from the DOM. */
export function computeDims(sw: number, sh: number): Dims {
  const ph = sw < 600;
  const W = ph ? Math.min(170, sw * 0.42) : Math.max(200, Math.min(310, sw * 0.2));
  const H = W * (ph ? 0.7 : 0.6);
  const D = W * (ph ? 0.66 : 0.62);
  const F = ph ? Math.min(2.4, (sw * 0.94) / W) : 1.95;
  return { sw, sh, ph, W, H, D, F };
}

/** Original `px`: on phones the pile is compressed horizontally towards the centre. */
export const px = (x: number, ph: boolean): number =>
  ph ? 0.5 + (x - 0.5) * 0.62 : x;

/** Original `rodFor`: rod length so the prongs hang just above the box's top edge. */
export const rodFor = (cy: number, h: number): number =>
  Math.max(14, cy - h / 2 - 60);

/** Original `cr`: claw target [x, rodLength] for box i sitting in the pile. */
export function clawTarget(i: number, d: Dims): [number, number] {
  const p = PILE[i];
  return [px(p[0], d.ph) * d.sw, rodFor(p[1] * d.sh, d.H)];
}
