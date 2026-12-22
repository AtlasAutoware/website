import { type CSSProperties, type Ref, useId } from "react";

/*
 * A word cut from vinyl. The cut edge follows the letters: it is the same word again behind the
 * first, with a fat round-joined stroke, plus one straight bar so the bottom edge comes out level.
 * A name is solid white with ink letters. A job is only the cut line, made with a mask so it works
 * on any background. Everything is in em, so the font size sizes the lot.
 */

const CUT = 0.356;
const LINE = 0.3;

function Edge({
  text,
  width,
  color,
  last,
}: {
  text: string;
  width: number;
  color: string;
  last: boolean;
}) {
  const paint: CSSProperties = { fill: color, stroke: color, strokeWidth: `${width}em` };
  return (
    <>
      <text x="0" y=".795em" style={paint}>
        {text}
      </text>
      <rect
        x=".06em"
        y=".25em"
        style={{ ...paint, width: "calc(100% - .1em)", height: last ? ".557em" : ".64em" }}
      />
    </>
  );
}

/** Long words get narrower letters, not smaller ones. */
const wide = (n: number) => (n > 24 ? 62 : n > 20 ? 75 : n > 16 ? 100 : 125);
const narrow = (n: number) => (n > 13 ? 62 : n > 11 ? 82 : 100);

export function Decal({
  text,
  named,
  className = "",
  ref,
}: {
  /** A line break starts a second line, cut in one piece with the first. */
  text: string;
  named: boolean;
  className?: string;
  ref?: Ref<HTMLSpanElement>;
}) {
  const id = useId();
  const lines = text.split("\n");
  const longest = Math.max(...lines.map((l) => l.length));
  return (
    <span
      ref={ref}
      className={`decal ${named ? "decal--named" : ""} ${className}`}
      style={{ "--wide": `${wide(longest)}%`, "--narrow": `${narrow(longest)}%` } as CSSProperties}
    >
      {lines.map((line, i) => {
        const last = i === lines.length - 1;
        return (
          <span key={line} className="decal__line">
            <svg aria-hidden="true" focusable="false">
              {named ? (
                <Edge text={line} width={CUT} color="#fff" last={last} />
              ) : (
                <>
                  <mask
                    id={`${id}-${i}`}
                    maskUnits="userSpaceOnUse"
                    x="-1em"
                    y="-1em"
                    width="60em"
                    height="4em"
                  >
                    <Edge text={line} width={CUT} color="#fff" last={last} />
                    <Edge text={line} width={LINE} color="#000" last={last} />
                  </mask>
                  <rect
                    x="-.5em"
                    y="-.5em"
                    fill="#fff"
                    mask={`url(#${id}-${i})`}
                    style={{ width: "calc(100% + 1em)", height: "2em" }}
                  />
                </>
              )}
            </svg>
            <span className="decal__text">
              {line}
              {last ? "" : " "}
            </span>
          </span>
        );
      })}
    </span>
  );
}
