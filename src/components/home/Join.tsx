import { Br } from "@/components/PageTop";
import { JOIN_URL } from "@/lib/site";
import closeL from "@/assets/car/close-up-l.webp";
import closeS from "@/assets/car/close-up-s.webp";

export function Join() {
  return (
    <section className="join aa-white">
      <div className="join__text">
        <h2 className="aa-head">
          Any TJ
          <Br />
          student
          <Br />
          can join.
        </h2>
        <p className="aa-lead">
          Wednesdays, 8th period, B block. There are about 20 of us, nobody is paid, and older
          members teach newer ones.
        </p>
        <p>
          <a href={JOIN_URL} className="aa-btn" rel="noopener noreferrer">
            Join the team
          </a>
        </p>
      </div>
      <img
        className="join__pic"
        src={closeS}
        srcSet={`${closeS} 800w, ${closeL} 1440w`}
        sizes="(max-width: 899px) 100vw, 50vw"
        width={1440}
        height={1640}
        loading="lazy"
        decoding="async"
        alt="Close-up photo of the car’s computer: its gold pins, its fan and heatsink, and the burned edge of the plywood deck."
      />
    </section>
  );
}
