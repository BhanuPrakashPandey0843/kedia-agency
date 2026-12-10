import type { BoxData } from "@/src/data/boxes";

type BoxDoorsProps = {
  box: BoxData;
};

/**
 * The two doors. Each door carries half of the two-line label, and the outside of each door has the
 * same text in the same position. The inside (.db) is the back of the door. Same markup as the original.
 */
export default function BoxDoors({ box }: BoxDoorsProps) {
  return (
    <>
      <div className="door dl">
        <div className="df">
          <span className="nm">
            {box.label[0]}
            <br />
            {box.label[1]}
          </span>
          <small>A box of bold ideas &amp; some serious fun</small>
        </div>
        <div className="db" />
      </div>
      <div className="door dr">
        <div className="df">
          <span className="nm">
            {box.label[0]}
            <br />
            {box.label[1]}
          </span>
          <i className="st" />
          <i className="tag">{box.tag}</i>
        </div>
        <div className="db" />
      </div>
    </>
  );
}
