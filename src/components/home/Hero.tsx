import { Link } from "@tanstack/react-router";
import { JOIN_URL } from "@/lib/site";
import still1200 from "@/assets/car/hero-1200.webp";
import still1600 from "@/assets/car/hero-1600.webp";
import still2400 from "@/assets/car/hero-2400.webp";

/** One still picture, no intro: anything that fades or sweeps on load looks like a flicker. */
export function Hero() {
  return (
    <section className="hero aa-red" aria-labelledby="hero-title">
      <div className="hero__pic">
        <img
          className="hero__still"
          src={still1600}
          srcSet={`${still1200} 1200w, ${still1600} 1600w, ${still2400} 2400w`}
          sizes="(max-width: 899px) 150vw, 100vw"
          width={2400}
          height={1500}
          alt="Render of the car, a small off-road truck with a plywood deck, a computer, a camera and a lidar, in front of the figures 1/10 cut from the same plywood."
          fetchPriority="high"
          decoding="async"
        />
      </div>
      <div className="aa-wrap hero__in">
        <h1 id="hero-title" className="aa-display">
          One tenth the size.
        </h1>
        <div className="hero__foot">
          <p className="hero__pitch">
            A self-driving race car, built by about 20 high school students in Fairfax, Virginia.
          </p>
          <div className="aa-actions">
            <Link to="/donate" hash="sponsoring" className="aa-btn">
              Sponsor the car
            </Link>
            <a href={JOIN_URL} className="aa-link aa-link--strong" rel="noopener noreferrer">
              Join the team
            </a>
          </div>
        </div>
        <p className="aa-small hero__note">This is a render. The real one is further down.</p>
      </div>
    </section>
  );
}
