import { Fragment } from "react";
import Image from "next/image";
import type { Block, BoxData, HeadingPart } from "@/src/data/boxes";

function renderHeading(parts: HeadingPart[]) {
  return parts.map((part, i) =>
    typeof part === "string" ? (
      <Fragment key={i}>{part}</Fragment>
    ) : (
      <em key={i}>{part.em}</em>
    ),
  );
}

function renderBlock(block: Block, i: number) {
  switch (block.type) {
    case "p":
      if (block.photo) {
        return (
          <div className="intro" key={i}>
            <p>{block.text}</p>
            <figure className="portrait">
              <Image
                src={block.photo.src}
                alt={block.photo.alt}
                width={block.photo.width}
                height={block.photo.height}
                sizes="320px"
                priority
              />
            </figure>
          </div>
        );
      }
      return <p key={i}>{block.text}</p>;
    case "list":
      return (
        <ul key={i} className={block.dense ? "dense" : undefined}>
          {block.items.map((item) => (
            <li key={item.title}>
              <b>{item.title}</b> · {item.text}
            </li>
          ))}
        </ul>
      );
    case "chips":
      return (
        <div className="chips" key={i}>
          {block.items.map((item) => (
            <span key={item}>{item}</span>
          ))}
        </div>
      );
    case "links":
      return (
        <div className="links" key={i}>
          {block.items.map((item) => {
            const external = item.href.startsWith("https://");
            return (
              <a
                key={item.href}
                href={item.href}
                target={external ? "_blank" : undefined}
                rel={external ? "noopener noreferrer" : undefined}
              >
                {item.label}
              </a>
            );
          })}
        </div>
      );
  }
}

/**
 * The content panel that sits on the inside wall. It is inert and transparent until the box opens;
 * the controller switches inert off and focuses the heading when the box opens.
 */
export default function BoxContent({ box }: { box: BoxData }) {
  return (
    <div className="ct" inert>
      <small>{box.kicker}</small>
      <h2 tabIndex={-1}>{renderHeading(box.heading)}</h2>
      {box.body.map(renderBlock)}
    </div>
  );
}
