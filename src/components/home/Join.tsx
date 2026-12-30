import { Link } from "@tanstack/react-router";
import { Br } from "@/components/PageTop";
import closeL from "@/assets/car/close-up-l.webp";
import closeS from "@/assets/car/close-up-s.webp";

export function Join() {
  return (
    <section className="join aa-white">
      <div className="join__text">
        <h2 className="aa-head">
          We’re full
          <Br />
          right now.
        </h2>
        <p className="aa-lead">
          There are about 20 of us, nobody is paid, and older members teach newer ones. We can’t
          take more people at the moment.
        </p>
        <p>
          <Link to="/join" className="aa-btn">
            About joining
          </Link>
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
