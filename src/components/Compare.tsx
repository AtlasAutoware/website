import { useId, useRef, useState, type CSSProperties, type PointerEvent } from "react";

type Side = { small: string; large: string; alt: string };

/**
 * Two pictures from exactly the same camera with a bar between them. The pointer moves the bar
 * straight away with no easing; the arrow keys work through a real range input. A vertical swipe
 * still scrolls the page.
 */
export function Compare({
  a,
  b,
  width,
  height,
  sizes,
  label,
  start = 61,
  className = "",
}: {
  a: Side;
  b: Side;
  width: number;
  height: number;
  sizes: string;
  label: string;
  start?: number;
  className?: string;
}) {
  const id = useId();
  const box = useRef<HTMLDivElement>(null);
  const drag = useRef(false);
  const [x, setX] = useState(start);

  const move = (e: PointerEvent) => {
    const r = box.current?.getBoundingClientRect();
    if (r) setX(Math.min(100, Math.max(0, ((e.clientX - r.left) / r.width) * 100)));
  };
  const picture = (side: Side, name: string) => (
    <img
      className={name}
      src={side.small}
      srcSet={`${side.small} ${Math.round(width / 2)}w, ${side.large} ${width}w`}
      sizes={sizes}
      width={width}
      height={height}
      alt={side.alt}
      loading="lazy"
      decoding="async"
      draggable={false}
    />
  );

  return (
    <div
      ref={box}
      className={`cmp ${className}`}
      style={{ "--x": `${x}%`, aspectRatio: `${width} / ${height}` } as CSSProperties}
      onPointerDown={(e) => {
        if (e.button !== 0) return;
        drag.current = true;
        e.currentTarget.setPointerCapture(e.pointerId);
        if (e.pointerType === "mouse") move(e);
      }}
      onPointerMove={(e) => drag.current && move(e)}
      onPointerUp={(e) => {
        // A tap puts the bar there; a vertical swipe is cancelled by the browser and never gets here.
        if (drag.current && e.pointerType !== "mouse") move(e);
        drag.current = false;
      }}
      onPointerCancel={() => (drag.current = false)}
    >
      {picture(a, "cmp__a")}
      {picture(b, "cmp__b")}
      <div className="cmp__bar" aria-hidden="true">
        <span>
          <svg
            viewBox="0 0 24 24"
            width="28"
            height="28"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.6"
          >
            <path d="M9 5 2.5 12 9 19M15 5l6.5 7L15 19" />
          </svg>
        </span>
      </div>
      <label className="sr-only" htmlFor={id}>
        {label}
      </label>
      <input
        id={id}
        className="cmp__range"
        type="range"
        min={0}
        max={100}
        step={2}
        value={Math.round(x / 2) * 2}
        onChange={(e) => setX(Number(e.target.value))}
      />
    </div>
  );
}
