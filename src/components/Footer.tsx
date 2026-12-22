import { Link } from "@tanstack/react-router";
import { Mark } from "@/components/Mark";
import { CONTACT_EMAIL } from "@/lib/meta";
import { GITHUB_URL, JOIN_URL, LINKEDIN_URL } from "@/lib/site";

export function Footer() {
  return (
    <footer className="aa-footer">
      <div className="aa-wrap">
        <div className="aa-footer__top">
          <div>
            <Link to="/" className="aa-footer__mark" aria-label="Atlas Autoware, home">
              <Mark />
            </Link>
            <p>
              Atlas Autoware is a student-run 501(c)(3) nonprofit in Fairfax, Virginia. We build a{" "}
              <span className="whitespace-nowrap">1/10-scale</span> self-driving race car.
            </p>
            <p>
              3920 Green Look Court, Fairfax, VA 22033-2725
              <br />
              <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
            </p>
          </div>
          <ul>
            <li>
              <Link to="/the-car">The car</Link>
            </li>
            <li>
              <Link to="/car-v2">The rebuild</Link>
            </li>
            <li>
              <Link to="/team">The team</Link>
            </li>
            <li>
              <Link to="/events">Events</Link>
            </li>
            <li>
              <Link to="/about">About</Link>
            </li>
          </ul>
          <ul>
            <li>
              <Link to="/donate">Donate</Link>
            </li>
            <li>
              <Link to="/donate" hash="sponsoring">
                Sponsor the car
              </Link>
            </li>
            <li>
              <a href={JOIN_URL} rel="noopener noreferrer">
                Join the team
              </a>
            </li>
            <li>
              <a href={GITHUB_URL} rel="noopener noreferrer">
                GitHub
              </a>
            </li>
            <li>
              <a href={LINKEDIN_URL} rel="noopener noreferrer">
                LinkedIn
              </a>
            </li>
          </ul>
          <ul>
            <li>
              <Link to="/privacy">Privacy</Link>
            </li>
            <li>
              <Link to="/nondiscrimination">Non-discrimination</Link>
            </li>
            <li>
              <Link to="/reserves">Reserves policy</Link>
            </li>
          </ul>
        </div>
        <p className="aa-footer__legal">
          © {new Date().getFullYear()} Atlas Autoware. A 501(c)(3) nonprofit, EIN{" "}
          <span className="whitespace-nowrap">88-3747265</span>. Not affiliated with, endorsed by,
          or sponsored by the Autoware Foundation.
        </p>
      </div>
    </footer>
  );
}
