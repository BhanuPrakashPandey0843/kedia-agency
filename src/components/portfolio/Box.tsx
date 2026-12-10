import { BLOB_COLORS, type BoxData } from "@/src/data/boxes";
import BoxContent from "./BoxContent";
import BoxDoors from "./BoxDoors";

type BoxProps = {
  box: BoxData;
  index: number;
  onSelect: (index: number) => void;
};

/**
 * One 3D box. Same nesting as the original: .pos > .lift > .tilt, with the top, the two debbie ends,
 * the back, the inner wall (which holds the content), the two doors, and the transparent hit button.
 * The nesting must not change, because preserve-3d depends on it.
 */
export default function Box({ box, index, onSelect }: BoxProps) {
  return (
    <div className={`pos ${box.tone}`} data-box={index}>
      <div className="lift">
        <div className="tilt">
          <div className="f top">
            <i className="tape" />
            <div className="blobs">
              {BLOB_COLORS.map((colour) => (
                <u key={colour} style={{ background: colour }} />
              ))}
            </div>
          </div>
          <div className="f lft end">
            <span>archana</span>
          </div>
          <div className="f rgt end">
            <span>archana</span>
          </div>
          <div className="f back" />
          <div className="f wall">
            <BoxContent box={box} />
          </div>
          <BoxDoors box={box} />
          <button
            className="hit"
            type="button"
            aria-label={`Open box: ${box.label.join(" ")}`}
            onClick={() => onSelect(index)}
          />
        </div>
      </div>
    </div>
  );
}
