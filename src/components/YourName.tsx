import {
  type KeyboardEvent,
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import { Decal } from "@/components/Decal";
import carL from "@/assets/car/team-l.webp";
import carS from "@/assets/car/team-s.webp";

const calm = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Type a name and it goes on the side of the car. Nothing leaves the page, and nothing is kept. */
export function YourName({ children }: { children: React.ReactNode }) {
  const [typed, setTyped] = useState("");
  const name = typed.replace(/\s+/g, " ").trim();
  const stage = useRef<HTMLDivElement>(null);
  const decal = useRef<HTMLSpanElement>(null);
  const was = useRef(false);

  // The widest letters that fit the clear stretch of the chassis win; after that they shrink.
  const fit = useCallback(() => {
    const el = decal.current;
    const car = stage.current?.querySelector("img");
    if (!el || !car) return;
    const room = car.offsetWidth * 0.4;
    const phone = window.matchMedia("(max-width: 899px)").matches;
    el.style.fontSize = "";
    for (const w of phone ? [100, 87, 75, 62] : [125, 112, 100, 87, 75, 62]) {
      el.style.fontStretch = `${w}%`;
      el.style.letterSpacing = w < 100 ? "-.005em" : "";
      if (el.offsetWidth <= room) return;
    }
    el.style.fontSize = `${(parseFloat(getComputedStyle(el).fontSize) * room) / el.offsetWidth}px`;
  }, []);

  useLayoutEffect(() => {
    fit();
    const el = decal.current;
    const on = name !== "";
    // The first letter floods the outline.
    if (el && on && !was.current && !calm()) {
      el.querySelector("svg")?.animate({ opacity: [0, 1] }, 120);
      el.querySelector(".decal__text")?.animate({ color: ["#fff", "#1d1d1b"] }, 120);
    }
    was.current = on;
  }, [name, fit]);

  useEffect(() => {
    window.addEventListener("resize", fit);
    document.fonts?.ready.then(fit);
    return () => window.removeEventListener("resize", fit);
  }, [fit]);

  const onKey = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Escape") setTyped("");
    if (e.key !== "Enter") return;
    // Press it on.
    if (name && !calm())
      decal.current?.animate(
        { scale: ["1.05", "1"] },
        { duration: 180, easing: "cubic-bezier(.2, 0, 0, 1)" },
      );
    if (window.matchMedia("(pointer: coarse)").matches) e.currentTarget.blur();
  };

  return (
    <>
      <div className="aa-wrap">
        <h2 className="aa-head">Your name here.</h2>
        <div className="aa-grid yourname__cols">
          <div>{children}</div>
          <div className="yourname__field">
            <label htmlFor="yourname">Try your name on it</label>
            <input
              id="yourname"
              type="text"
              value={typed}
              maxLength={24}
              autoComplete="off"
              spellCheck={false}
              enterKeyHint="done"
              aria-describedby="yourname-note"
              onChange={(e) => setTyped(e.target.value)}
              onKeyDown={onKey}
            />
            <p id="yourname-note" className="aa-small">
              Only you can see this. Nothing is saved.
            </p>
          </div>
          {/* The field does nothing without scripts. */}
          <noscript>
            <style>{".yourname__field{display:none}"}</style>
          </noscript>
        </div>
      </div>
      <div ref={stage} className="yourname__stage">
        <img
          src={carS}
          srcSet={`${carS} 1440w, ${carL} 2880w`}
          sizes="(max-width: 899px) 175vw, 100vw"
          width={2880}
          height={1560}
          loading="lazy"
          decoding="async"
          alt="Render of the car from its right side, close up, nose to the right. There is a decal on the side of the chassis."
        />
        <Decal ref={decal} text={name || "Your name"} named={name !== ""} />
      </div>
      <p className="aa-wrap aa-small aa-render">Render.</p>
    </>
  );
}
