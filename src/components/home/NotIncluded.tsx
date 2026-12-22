import { Link } from "@tanstack/react-router";
import { SEASON_GOAL, SEASON_LEFT, SEASON_MET, SEASON_RAISED, usd } from "@/lib/season";
import kitL from "@/assets/car/kit-l.webp";
import kitS from "@/assets/car/kit-s.webp";
import tallL from "@/assets/car/kit-tall-l.webp";
import tallS from "@/assets/car/kit-tall-s.webp";

/** The ask, as a kit laid out with the missing pieces marked. */
export function NotIncluded() {
  return (
    <section className="kit aa-red">
      <div className="aa-wrap kit__cols">
        <div className="kit__text">
          <h2 className="aa-head">Not included.</h2>
          <p className="aa-lead">
            Everything laid out here, we have. The gaps are what the money is for, and American
            Legion Post 28 has already covered one.
          </p>
          <div className="kit__sum">
            <p className="aa-head">{SEASON_MET ? "We made it." : usd(SEASON_LEFT)}</p>
            <p className="aa-lead">
              {SEASON_MET
                ? `${usd(SEASON_RAISED)} of this season’s ${usd(SEASON_GOAL)} has come in. Thank you.`
                : `to go. ${usd(SEASON_RAISED)} of this season’s ${usd(SEASON_GOAL)} has come in.`}
            </p>
          </div>
          <div className="aa-actions">
            <Link to="/donate" className="aa-btn">
              Donate
            </Link>
            <Link to="/donate" hash="sponsoring" className="aa-link aa-link--strong">
              Sponsor the car
            </Link>
          </div>
        </div>
        <div className="kit__pic">
          <picture>
            <source
              media="(max-width: 899px)"
              srcSet={`${tallS} 800w, ${tallL} 1300w`}
              sizes="100vw"
              width={1300}
              height={1560}
            />
            <img
              src={kitS}
              srcSet={`${kitS} 1100w, ${kitL} 2200w`}
              sizes="66vw"
              width={2200}
              height={1080}
              loading="lazy"
              decoding="async"
              alt="Render of the kit from above: the rolling chassis, the plywood deck, the motor, the battery, the computer, the motor controller, the wiring, the lidar and the camera, laid out in rows."
            />
          </picture>
          <ul className="kit__gaps">
            <li className="is-full">
              <strong>Circuit boards</strong>
              <span>American Legion Post 28 has this one.</span>
            </li>
            <li className={SEASON_MET ? "is-full" : undefined}>
              <strong>The rest of the parts</strong>
              <span>For the rebuild. {SEASON_MET ? "Covered." : "Still open."}</span>
            </li>
            <li className={SEASON_MET ? "is-full" : undefined}>
              <strong>The trip to the next race</strong>
              <span>Spring 2027. {SEASON_MET ? "Covered." : "Still open."}</span>
            </li>
          </ul>
        </div>
      </div>
      <p className="aa-wrap aa-small aa-render kit__note">Render.</p>
    </section>
  );
}
