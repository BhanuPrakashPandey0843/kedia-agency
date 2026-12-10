const PRONG = "M50 3C34 3 14 2 5 8C1 12 1 24 6 34Q8 38 14 37";

/** One finger: a dark shadow, the chrome stroke, and a thin highlight. Same three paths as the original. */
function Finger() {
  return (
    <>
      <path
        d={PRONG}
        stroke="rgba(0,0,0,.25)"
        strokeWidth={9}
        transform="translate(0 3)"
      />
      <path d={PRONG} stroke="url(#ch)" strokeWidth={6} />
      <path
        d={PRONG}
        stroke="#fff"
        strokeWidth={1.2}
        opacity={0.85}
        transform="translate(0 -1)"
      />
    </>
  );
}

/**
 * The two prongs. The right prong is the left prong mirrored about x=50. The mirror is a plain
 * scale(-1 1) about the group's origin (50px 2px, set in CSS), so it stays on the centre line.
 * Approved claw Option C: see the D2 note in globals.css.
 */
export default function ClawProngs() {
  return (
    <svg
      className="prongs"
      id="prongs"
      viewBox="0 0 100 40"
      preserveAspectRatio="none"
    >
      <defs>
        <linearGradient id="ch" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#2f3237" />
          <stop offset=".35" stopColor="#f4f5f7" />
          <stop offset=".7" stopColor="#a3a7ae" />
          <stop offset="1" stopColor="#33363b" />
        </linearGradient>
      </defs>
      <g className="pl">
        <Finger />
      </g>
      <g className="pr" transform="scale(-1 1)">
        <g className="pl" style={{ transform: "none" }}>
          <Finger />
        </g>
      </g>
    </svg>
  );
}
