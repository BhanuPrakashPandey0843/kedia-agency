import ClawProngs from "./ClawProngs";

/**
 * The mechanical claw: threaded rod, pink cable, hanging loop, chrome hub, and the prongs. The
 * container is positioned and sized by the animation controller (left, --r). It starts with the
 * `open` class, exactly as in the original HTML.
 */
export default function Claw() {
  return (
    <div className="claw open" id="claw" aria-hidden="true">
      <div className="rod" />
      <div className="cable" />
      <svg className="loop" width="40" height="34" viewBox="0 0 40 34">
        <defs>
          <linearGradient id="cg" x1="0" x2="1">
            <stop offset="0" stopColor="#2f3237" />
            <stop offset=".4" stopColor="#f4f5f7" />
            <stop offset=".72" stopColor="#a3a7ae" />
            <stop offset="1" stopColor="#33363b" />
          </linearGradient>
        </defs>
        <path
          d="M11 0V12Q11 26 -2 26Q-12 26 -12 34"
          fill="none"
          stroke="#e85b9d"
          strokeWidth={7}
        />
        <path
          d="M11 0V12Q11 26 -2 26Q-12 26 -12 34"
          fill="none"
          stroke="#ffa6d0"
          strokeWidth={7}
          strokeDasharray="3 3"
        />
      </svg>
      <div className="hub" />
      <ClawProngs />
    </div>
  );
}
