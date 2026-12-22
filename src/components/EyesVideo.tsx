import { useEffect, useRef, useState } from "react";
import { Br } from "@/components/PageTop";
import clipL from "@/assets/car/eyes-1080.mp4";
import clipS from "@/assets/car/eyes-720.mp4";
import first from "@/assets/car/eyes-first.webp";
import last from "@/assets/car/eyes-last.webp";

type State = "ready" | "playing" | "paused" | "ended";
const SAYS: Record<State, string> = {
  ready: "Play the video",
  playing: "Pause",
  paused: "Play",
  ended: "Play it again",
};

/**
 * Phone footage of the car with the lidar, its riser and the camera drawn in, about where they'll
 * sit: neither was on the car when it was filmed. Plays once when it comes into view; for people
 * who ask for less motion it waits for the button and shows its last frame until then.
 */
export function EyesVideo() {
  const video = useRef<HTMLVideoElement>(null);
  const [state, setState] = useState<State>("ready");
  const [poster, setPoster] = useState(last);

  useEffect(() => {
    const el = video.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    setPoster(first);
    const io = new IntersectionObserver(
      (e) => {
        if (!e.some((x) => x.isIntersecting)) return;
        io.disconnect();
        el.play().catch(() => setPoster(last));
      },
      { threshold: 0.55 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const press = () => {
    const el = video.current;
    if (!el) return;
    if (state === "playing") el.pause();
    else el.play().catch(() => setPoster(last));
  };

  return (
    <section className="join eyes aa-white">
      <div className="join__text">
        <h2 className="aa-head">
          Eyes
          <Br />
          go here.
        </h2>
        <p className="aa-lead">
          The lidar and the camera are off the car while we work on it. We filmed the car on a
          phone, then drew them in about where they’ll sit.
        </p>
        <p>
          <button type="button" className="aa-btn eyes__btn" onClick={press}>
            {SAYS[state]}
          </button>
        </p>
        <p className="aa-small">
          Phone video. The lidar, the camera and the red sweep are drawn in.
        </p>
      </div>
      <video
        ref={video}
        className="join__pic"
        width={1080}
        height={1350}
        muted
        playsInline
        preload="none"
        poster={poster}
        aria-label="Phone video of the car’s empty plywood nose. A black mount, a lidar and a camera drop into place on it, and a red line sweeps around from the lidar."
        onPlay={() => setState("playing")}
        onPause={(e) => setState(e.currentTarget.ended ? "ended" : "paused")}
        onEnded={() => setState("ended")}
      >
        <source src={clipS} type="video/mp4" media="(max-width: 899px)" />
        <source src={clipL} type="video/mp4" />
      </video>
    </section>
  );
}
