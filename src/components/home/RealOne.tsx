import { Compare } from "@/components/Compare";
import { Br } from "@/components/PageTop";
import { NOW } from "@/lib/site";
import photoL from "@/assets/car/real-photo-l.webp";
import photoS from "@/assets/car/real-photo-s.webp";
import renderL from "@/assets/car/real-render-l.webp";
import renderS from "@/assets/car/real-render-s.webp";

export function RealOne() {
  return (
    <section className="real aa-red">
      <div className="aa-wrap aa-grid real__head">
        <h2 className="aa-head">
          The real one
          <Br />
          is messier.
        </h2>
        <p className="aa-lead">{NOW.photo}</p>
      </div>
      <Compare
        className="real__cmp"
        width={1932}
        height={1080}
        label="Compare the photo with the render"
        sizes="(max-width: 899px) 720px, 92vw"
        a={{
          small: photoS,
          large: photoL,
          alt: "Photo of the real car from above, in December 2026: a plywood deck with a computer, a motor controller and a tangle of wires, and no camera or lidar.",
        }}
        b={{
          small: renderS,
          large: renderL,
          alt: "Render of the same car from the same angle, with the lidar and the camera on its nose.",
        }}
      />
      <p className="aa-wrap aa-small real__note">
        Left: photo. Right: render, with the sensors about where they’ll go.
      </p>
    </section>
  );
}
