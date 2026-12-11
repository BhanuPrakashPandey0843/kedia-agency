/**
 * Pointer tilt: while the pointer moves over an idle box, the box leans toward it. It only writes two
 * CSS custom properties (--tx and --ty, both in -1..1) on the box's .lift element. The stylesheet turns
 * them into rotation. The animation controller never writes to .lift's inline style, so the two cannot
 * conflict.
 *
 * Attached only on fine-pointer devices that allow hover, and only when reduced motion is not requested.
 * Returns a function that removes every listener.
 */

const clamp = (v: number): number => Math.max(-1, Math.min(1, v));

export function attachPointerTilt(stage: HTMLElement): () => void {
  const canHover = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!canHover || reduce) return () => {};

  const cleanups: Array<() => void> = [];

  stage.querySelectorAll<HTMLElement>("[data-box]").forEach((pos) => {
    const lift = pos.querySelector<HTMLElement>(".lift");
    const wall = pos.querySelector<HTMLElement>(".wall");
    if (!lift || !wall) return;

    let frame = 0;
    let pointerX = 0;
    let pointerY = 0;

    const apply = (): void => {
      frame = 0;
      const r = wall.getBoundingClientRect();
      const nx = clamp((pointerX - (r.left + r.width / 2)) / (r.width / 2));
      const ny = clamp((pointerY - (r.top + r.height / 2)) / (r.height / 2));
      lift.style.setProperty("--tx", nx.toFixed(3));
      lift.style.setProperty("--ty", ny.toFixed(3));
    };

    const onMove = (e: PointerEvent): void => {
      if (pos.classList.contains("held")) return; // a held box is not tilted
      pointerX = e.clientX;
      pointerY = e.clientY;
      if (frame === 0) frame = window.requestAnimationFrame(apply);
    };

    const onLeave = (): void => {
      if (frame !== 0) window.cancelAnimationFrame(frame);
      frame = 0;
      lift.style.setProperty("--tx", "0");
      lift.style.setProperty("--ty", "0");
    };

    pos.addEventListener("pointermove", onMove);
    pos.addEventListener("pointerleave", onLeave);
    cleanups.push(() => {
      pos.removeEventListener("pointermove", onMove);
      pos.removeEventListener("pointerleave", onLeave);
      if (frame !== 0) window.cancelAnimationFrame(frame);
    });
  });

  return () => {
    cleanups.forEach((cleanup) => cleanup());
  };
}
