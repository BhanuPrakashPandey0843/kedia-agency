import { PILE } from "@/src/data/boxes";
import {
  RH,
  clawTarget,
  computeDims,
  px,
  type Dims,
} from "@/src/lib/layout-calculations";

/**
 * Scene controller: a TypeScript port of the original script's scene engine (dims, pile, hold, setClaw,
 * layout, go, run, Escape, and the initial auto-open). It drives the DOM through inline styles and
 * classList, so React never re-renders during an animation.
 *
 * Timings and the request queue are exactly the original's. Two original bugs are fixed, and only their
 * resize behaviour differs from the original:
 *
 *  F1 (`presentHeld`): the original chose the scene layout from `held`, which is set only when a pick
 *     finishes and cleared only when a release finishes. A resize during a pick therefore moved the lifting
 *     box back to its pile position while it still carried the `held` class. Layout now reads `presentHeld`,
 *     which is set when the lift starts and cleared when the release starts, the moments the box's geometry
 *     changes.
 *
 *  F2 (`clawGoal`): the original's layout always put the claw at its home or hold position, whatever step
 *     the pick was in. The controller records the claw's current goal and re-applies it with the new
 *     dimensions on resize. Every goal uses the same numbers as the original's setClaw call for that step.
 *
 * Additions that do not change any timing or queue behaviour:
 *  - Clicking (or pressing Escape for) the box that is already open adds a short `nudge` class to its .lift,
 *    as feedback. It never queues anything, exactly as the original ignored the request.
 *  - Resize events are coalesced to at most one layout per animation frame. The final layout is identical.
 *
 * `state.held` keeps the original meaning and timing. It still controls the click guard and the queue.
 *
 * Ownership rule: this controller is the only writer of
 *  - inline styles on .pos, .tilt, #claw and #prongs
 *  - the `open` and `held` classes on .pos, the `open` class on #claw, and the `nudge` class on .lift
 *  - the `inert` property on .ct and the --fit custom property on .ct
 */

export interface Controller {
  /** Recompute and apply the whole scene instantly (original `layout()`). */
  layout(): void;
  /** Queue box `i` for pickup (original `go(i)`). */
  go(i: number): void;
  /** Stop all work, remove listeners and cancel pending waits. Safe to call more than once. */
  destroy(): void;
}

/** Where the claw is headed right now, described so it can be recomputed for new dimensions. */
type ClawGoal =
  | { kind: "home" }
  | { kind: "pile"; index: number; lift: boolean }
  | { kind: "hold" };

interface BoxEls {
  pos: HTMLElement;
  lift: HTMLElement;
  tilt: HTMLElement;
  ct: HTMLElement;
  heading: HTMLElement;
}

function must<T>(el: T | null, what: string): T {
  if (el === null) {
    throw new Error(`[portfolio] missing element: ${what}`);
  }
  return el;
}

export function createController(stage: HTMLElement): Controller {
  const claw = must(stage.querySelector<HTMLElement>("#claw"), "#claw");
  const prongs = must(
    stage.querySelector<SVGSVGElement>("#prongs"),
    "#prongs",
  );

  // `.pos` elements in DOM order = box index order (same as the original `els`).
  const boxes: BoxEls[] = Array.from(
    stage.querySelectorAll<HTMLElement>("[data-box]"),
  ).map((pos, i) => {
    const ct = must(pos.querySelector<HTMLElement>(".ct"), `box ${i} .ct`);
    return {
      pos,
      lift: must(pos.querySelector<HTMLElement>(".lift"), `box ${i} .lift`),
      tilt: must(pos.querySelector<HTMLElement>(".tilt"), `box ${i} .tilt`),
      ct,
      heading: must(ct.querySelector<HTMLElement>("h2"), `box ${i} h2`),
    };
  });

  if (boxes.length !== PILE.length) {
    throw new Error(
      `[portfolio] expected ${PILE.length} boxes, found ${boxes.length}`,
    );
  }

  let alive = true;
  let d: Dims = computeDims(stage.clientWidth, stage.clientHeight); // original `dims()`
  const state: { held: number | null } = { held: null }; // original `held` (guard, queue)
  let presentHeld: number | null = null; // F1: box whose geometry is currently the hold geometry
  let clawGoal: ClawGoal = { kind: "home" }; // F2: where the claw is headed right now
  let busy = false; // original `busy`
  let resizeFrame = 0; // pending animation frame for a coalesced resize
  const queue: number[] = []; // original `q`
  const pendingWaits = new Set<() => void>();

  // Original: const reduce = matchMedia(...).matches; const M = reduce ? 0.01 : 1;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const M = reduce ? 0.01 : 1;

  /** Original `pile(i, d)`: send box i to its slot in the pile over `dur` ms. */
  function pile(i: number, dur: number): void {
    const p = PILE[i];
    const { pos, tilt } = boxes[i];
    pos.style.setProperty("--d", `${dur}ms`);
    pos.style.setProperty("--W", `${d.W}px`);
    pos.style.setProperty("--H", `${d.H}px`);
    pos.style.setProperty("--D", `${d.D}px`);
    pos.style.transform = `translate3d(${px(p[0], d.ph) * d.sw}px,${p[1] * d.sh}px,0)`;
    pos.style.zIndex = String(Math.round(p[1] * 100));
    tilt.style.transform = `rotateX(${p[2]}deg) rotateY(${p[3]}deg) rotateZ(${p[4]}deg)`;
  }

  /** Original `hold(i, d)`: send box i to the showcase spot, scaled by F, over `dur` ms. */
  function hold(i: number, dur: number): void {
    const { pos, tilt } = boxes[i];
    const hh = d.H * d.F;
    pos.style.setProperty("--d", `${dur}ms`);
    pos.style.setProperty("--W", `${d.W * d.F}px`);
    pos.style.setProperty("--H", `${hh}px`);
    pos.style.setProperty("--D", `${d.D * d.F}px`);
    pos.style.transform = `translate3d(${d.sw / 2}px,${RH + 60 + hh / 2}px,0)`;
    pos.style.zIndex = "500";
    tilt.style.transform = "rotateX(-7deg) rotateY(-11deg) rotateZ(0deg)";
  }

  /** Original `setClaw(x, r, bw, bh, d)`: claw x, rod length, prong box size, duration. */
  function setClaw(
    x: number,
    r: number,
    bw: number,
    bh: number,
    dur: number,
  ): void {
    claw.style.setProperty("--d", `${dur}ms`);
    claw.style.left = `${x}px`;
    claw.style.setProperty("--r", `${r}px`);
    prongs.style.width = `${bw * 1.06}px`;
    prongs.style.height = `${bh * 0.3 + 14}px`;
  }

  /**
   * Apply a claw goal with the current dimensions. The numbers are the same as the original's setClaw
   * calls: home is (sw/2, 50, W, H); hold is (sw/2, RH, W*F, H*F); pile is cr(i), with the rod shortened
   * by 90px (never below 10) during the rise.
   */
  function applyClawGoal(goal: ClawGoal, dur: number): void {
    if (goal.kind === "home") {
      setClaw(d.sw / 2, 50, d.W, d.H, dur);
    } else if (goal.kind === "hold") {
      setClaw(d.sw / 2, RH, d.W * d.F, d.H * d.F, dur);
    } else {
      const [x, r] = clawTarget(goal.index, d);
      setClaw(x, goal.lift ? Math.max(10, r - 90) : r, d.W, d.H, dur);
    }
  }

  /**
   * Original `layout()`, with F1 and F2 applied: recompute dimensions and apply the whole scene instantly.
   * Layout decides where the selected box belongs from `presentHeld`, and where the claw belongs from
   * `clawGoal`.
   */
  function layout(): void {
    if (!alive) return;
    d = computeDims(stage.clientWidth, stage.clientHeight);
    boxes.forEach((_, i) => {
      if (i !== presentHeld) pile(i, 0);
    });
    if (presentHeld !== null) {
      hold(presentHeld, 0);
      fitText(presentHeld); // the box size changed, so refit its text
    }
    applyClawGoal(clawGoal, 0);
  }

  /**
   * Put the DOM into the clean initial state (the original's state at script start).
   * Needed because React StrictMode / Fast Refresh can run this on a DOM that a previous
   * controller already modified.
   */
  function reset(): void {
    state.held = null;
    presentHeld = null;
    clawGoal = { kind: "home" };
    boxes.forEach(({ pos, ct }) => {
      pos.classList.remove("open", "held");
      (ct as HTMLElement & { inert: boolean }).inert = true;
    });
    claw.classList.add("open");
  }

  /** Original `w(ms)`: a timer scaled by M, cancellable so unmounting never leaves work behind. */
  function wait(ms: number): Promise<void> {
    return new Promise((resolve) => {
      const timer = window.setTimeout(() => {
        pendingWaits.delete(cancel);
        resolve();
      }, ms * M);
      const cancel = (): void => {
        window.clearTimeout(timer);
        resolve();
      };
      pendingWaits.add(cancel);
    });
  }

  /**
   * Fit the open box's text to its panel. Content is a fixed-size panel, and some boxes have more text than
   * fits at the normal size. This sets --fit (1 = normal size) on the box's .ct; the stylesheet multiplies the
   * text and heading sizes by it. It only shrinks when the content is taller than the panel, and it shrinks
   * just enough, so boxes that already fit are untouched. The .measuring class switches off the reveal
   * offset while measuring, because a translated child would add to the measured height.
   */
  function fitText(i: number): void {
    const { ct } = boxes[i];
    const last = ct.lastElementChild as HTMLElement | null;
    if (!last) return;
    ct.classList.add("measuring");
    let fit = 1;
    ct.style.setProperty("--fit", "1");
    // Measure where the last block of content actually ends (layout position, so box tilt and transforms do not
    // matter), and keep it inside 94% of the panel so the last line never sits on the bottom edge.
    const limit = ct.clientHeight * 0.94;
    for (let n = 0; n < 12; n++) {
      const need = last.offsetTop + last.offsetHeight;
      if (need <= limit || fit <= 0.5) break;
      fit = Math.max(0.5, fit * (limit / need) * 0.97);
      ct.style.setProperty("--fit", fit.toFixed(3));
    }
    ct.classList.remove("measuring");
  }

  /** Original `run(i)`: one complete swap (release the held box if any, then pick box i). */
  async function run(i: number): Promise<void> {
    if (state.held !== null) {
      const h = state.held;
      const e = boxes[h];
      e.pos.classList.remove("open");
      e.ct.inert = true;
      await wait(450);
      if (!alive) return;
      e.pos.classList.remove("held");
      presentHeld = null; // F1: the release has started, so the box now belongs in the pile
      pile(h, 850);
      clawGoal = { kind: "pile", index: h, lift: false }; // F2
      applyClawGoal(clawGoal, 850);
      claw.classList.add("open");
      await wait(850);
      if (!alive) return;
      state.held = null;
    }

    clawGoal = { kind: "pile", index: i, lift: true }; // F2
    applyClawGoal(clawGoal, 750); // rise above the box
    await wait(750);
    if (!alive) return;
    clawGoal = { kind: "pile", index: i, lift: false }; // F2
    applyClawGoal(clawGoal, 560); // lower onto the box
    await wait(560);
    if (!alive) return;
    claw.classList.remove("open"); // close the prongs
    await wait(240);
    if (!alive) return;

    boxes[i].pos.classList.add("held");
    presentHeld = i; // F1: the lift has started, so the box now belongs at the showcase spot
    hold(i, 950); // lift to the showcase spot
    clawGoal = { kind: "hold" }; // F2
    applyClawGoal(clawGoal, 950);
    await wait(950);
    if (!alive) return;

    fitText(i); // size the text to the panel before the doors open
    boxes[i].pos.classList.add("open"); // open the doors
    state.held = i;
    await wait(750);
    if (!alive) return;

    const c = boxes[i].ct;
    c.inert = false;
    boxes[i].heading.focus({ preventScroll: true });
  }

  /** Feedback for a request on the box that is already open: a short bounce on its .lift. */
  function nudge(i: number): void {
    const { lift } = boxes[i];
    lift.classList.remove("nudge");
    void lift.offsetWidth; // restart the CSS animation if it is already running
    lift.classList.add("nudge");
  }

  /** Original `go(i)` plus its queue loop. Requests are queued, never dropped or merged. */
  function go(i: number): void {
    if (!alive) return;
    if (state.held === i) {
      nudge(i); // already open: acknowledge the request, change nothing else
      return;
    }
    if (queue.includes(i)) return;
    queue.push(i);
    if (busy) return;
    busy = true;
    void drain();
  }

  async function drain(): Promise<void> {
    while (alive && queue.length > 0) {
      const n = queue.shift() as number;
      if (n !== state.held) await run(n);
    }
    busy = false;
  }

  const onResize = (): void => {
    if (resizeFrame !== 0) return; // coalesce a burst of resize events into one layout per frame
    resizeFrame = window.requestAnimationFrame(() => {
      resizeFrame = 0;
      layout();
    });
  };
  const onKeyDown = (e: KeyboardEvent): void => {
    if (e.key === "Escape") go(0); // original: addEventListener('keydown', ...Escape → go(0))
  };

  reset();
  layout();
  // Web fonts can arrive after the first open; refit the open box once they are ready.
  void document.fonts?.ready.then(() => {
    if (alive && presentHeld !== null) fitText(presentHeld);
  });
  window.addEventListener("resize", onResize);
  window.addEventListener("keydown", onKeyDown);
  stage.dataset.ready = "1"; // reveals the box layer and claw (deviation D1)
  const startTimer = window.setTimeout(() => go(0), 500); // original: setTimeout(() => go(0), 500)

  return {
    layout,
    go,
    destroy(): void {
      if (!alive) return;
      alive = false;
      window.removeEventListener("resize", onResize);
      window.removeEventListener("keydown", onKeyDown);
      window.clearTimeout(startTimer);
      if (resizeFrame !== 0) window.cancelAnimationFrame(resizeFrame);
      resizeFrame = 0;
      for (const cancel of [...pendingWaits]) cancel();
      pendingWaits.clear();
      queue.length = 0;
    },
  };
}
