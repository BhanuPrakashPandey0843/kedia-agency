import { EMAIL, NAV } from "@/src/data/boxes";

type NavigationProps = {
  onSelect: (index: number) => void;
};

/** Top bar: logo, the four section buttons, and Let’s Talk. Same markup as the original <nav>. */
export default function Navigation({ onSelect }: NavigationProps) {
  return (
    <nav>
      <a className="logo" href="#" aria-label="Archana Kedia">
        archana
      </a>
      <ul>
        {NAV.map((item) => (
          <li key={item.label}>
            <button
              type="button"
              data-go={item.go}
              onClick={() => onSelect(item.go)}
            >
              {item.label}
            </button>
          </li>
        ))}
      </ul>
      <a className="lt" href={`mailto:${EMAIL}`}>
        Let’s Talk ↗
      </a>
    </nav>
  );
}
