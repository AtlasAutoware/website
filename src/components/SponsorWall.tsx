import { Link } from "@tanstack/react-router";
import { POST28 } from "@/lib/post28";

import gmuLogo from "@/assets/wall/gmu.webp";
import sickLogo from "@/assets/wall/sick.webp";
import atlasGcLogo from "@/assets/wall/atlas-gc.webp";
import segmentsAiLogo from "@/assets/wall/segments-ai.webp";
import thundercatLogo from "@/assets/wall/thundercat.webp";
import vspeLogo from "@/assets/wall/vspe.webp";
import fleursDaveLogo from "@/assets/wall/fleurs-dave.webp";
import rabLogo from "@/assets/wall/rab.webp";
import bachtorockLogo from "@/assets/wall/bachtorock.webp";
import allgoLogo from "@/assets/wall/allgo.webp";
import meanWellLogo from "@/assets/wall/mean-well.webp";
import lucidLogo from "@/assets/sponsors/lucid.svg";
import edmundOpticsLogo from "@/assets/sponsors/edmund-optics.svg";
import andersonPowerLogo from "@/assets/wall/anderson-power.webp";
import rc4wdLogo from "@/assets/wall/rc4wd.webp";
import progressiveRcLogo from "@/assets/wall/progressive-rc.webp";
import pixyCamLogo from "@/assets/wall/pixy-cam.webp";
import hitecLogo from "@/assets/wall/hitec.webp";
import openmvLogo from "@/assets/wall/openmv.webp";
import holmesHobbiesLogo from "@/assets/wall/holmes-hobbies.webp";
import orbbecLogo from "@/assets/wall/orbbec.webp";
import injoraLogo from "@/assets/wall/injora.webp";
import altitudeHobbiesLogo from "@/assets/wall/altitude-hobbies.webp";
import hakkoLogo from "@/assets/wall/hakko.webp";
import savoxLogo from "@/assets/wall/savox.webp";
import mcleanDentistryLogo from "@/assets/wall/mclean-dentistry.webp";
import misumiLogo from "@/assets/wall/misumi.webp";
import nvlxLabsLogo from "@/assets/wall/nvlx-labs.webp";
import andonstarLogo from "@/assets/wall/andonstar.webp";
import eloopLogo from "@/assets/wall/eloop.webp";
import infantry29Patch from "@/assets/sponsors/29th-infantry-division.svg";
import somireddyLawLogo from "@/assets/wall/somireddy-law.webp";
import cruisinOceanCityLogo from "@/assets/wall/cruisin-ocean-city.webp";
import dinoLiteLogo from "@/assets/wall/dino-lite.webp";
import triadEngineeringLogo from "@/assets/sponsors/triad-engineering.svg";
import cellsiteSolutionsLogo from "@/assets/wall/cellsite-solutions.webp";
import yatesDesygnLogo from "@/assets/wall/yates-desygn.webp";
import vfwLogo from "@/assets/wall/vfw.webp";
import vanillaCyberLogo from "@/assets/wall/vanilla-cyber.webp";
import novateurLogo from "@/assets/wall/novateur.webp";
import pattersonSheridanLogo from "@/assets/wall/patterson-sheridan.webp";
import giulianiAssociatesLogo from "@/assets/wall/giuliani-associates.webp";

type Sponsor = {
  name: string;
  /** Logo file. A sponsor without one is set in type, by its full name. */
  logo?: string;
  /** Where the logo links. Leave it out for a sponsor with no website of its own. */
  href?: string;
  /** Gave hardware rather than money. */
  hardware?: boolean;
  /** The logo is drawn for dark backgrounds, so it keeps a dark rectangle behind it. */
  darkPanel?: boolean;
  /** Print the name under the logo, for a logo that doesn't say who it is. */
  showName?: boolean;
};

type SponsorGroup = {
  id: "partner" | "lab" | "gold" | "silver" | "bronze" | "individual";
  label: string;
  sponsors: Sponsor[];
};

/**
 * The sponsor wall. Add a sponsor here once (logo file in src/assets/sponsors/) and it
 * shows up on both the home page and the donate page.
 */
const sponsorGroups: SponsorGroup[] = [
  {
    // October 2026: $2,060 toward car two, the build estimate we quoted the post.
    id: "partner",
    label: "Car two partner",
    sponsors: [{ name: POST28.fullName, href: POST28.href }],
  },
  {
    id: "lab",
    label: "Lab sponsor",
    sponsors: [{ name: "George Mason University", logo: gmuLogo, href: "https://www.gmu.edu/" }],
  },
  {
    id: "gold",
    label: "Gold",
    sponsors: [{ name: "SICK", logo: sickLogo, href: "https://www.sick.com/us/en/" }],
  },
  {
    id: "silver",
    label: "Silver",
    sponsors: [
      { name: "Atlas General Contractors", logo: atlasGcLogo, href: "https://atlasgc.org/" },
      { name: "Segments.ai", logo: segmentsAiLogo, href: "https://segments.ai/" },
      {
        // Falls Church IT company: donated two desktops (RTX 2070, i7-9700K) plus SSDs for the
        // training computer, October 2026. Logo from Renen Wasserman's email of 30 October.
        name: "Vanilla Cyber",
        logo: vanillaCyberLogo,
        href: "https://www.vanillacyber.com/",
        hardware: true,
      },
      {
        // Ashburn AI research firm (CTO Zeeshan Rasheed): donated a desktop with an RTX 2080 and
        // 64 GB RAM for model training, picked up November 2026. Logo is the file they emailed
        // (Oct 2026), to be used for this credit only.
        name: "Novateur Research Solutions",
        logo: novateurLogo,
        href: "https://novateur.ai/",
        hardware: true,
      },
      {
        // Dr. John Dolan's Driverless Intelligent Vehicles Lab at Carnegie Mellon: donated three
        // GPU servers (two with 2x NVIDIA Titan Xp) for model training, picked up 15 November
        // 2026. Dr. Dolan asked that the donation be credited to the DRIVE Lab. No logo file, so the
        // name is set in type.
        name: "DRIVE Lab, Carnegie Mellon University",
        href: "https://drive-lab-cmu.github.io/",
        hardware: true,
      },
    ],
  },
  {
    id: "bronze",
    label: "Bronze",
    sponsors: [
      {
        name: "ThunderCat Technology",
        logo: thundercatLogo,
        href: "https://www.thundercattech.com/",
      },
      {
        name: "Virginia Society of Professional Engineers",
        logo: vspeLogo,
        href: "https://www.vspe.org/",
      },
      { name: "Fleurs d'Ave", logo: fleursDaveLogo, href: "https://www.fleursdave.com/" },
      {
        name: "Royal Auto Body of Sterling",
        logo: rabLogo,
        href: "https://www.royalautobodyofsterling.net/",
      },
      { name: "Bach to Rock", logo: bachtorockLogo, href: "https://www.bachtorock.com/" },
      { name: "AllgoRhythm", logo: allgoLogo, href: "https://gorhythms.com/" },
      {
        name: "McLean Family Dentistry",
        logo: mcleanDentistryLogo,
        href: "https://www.mcleanfamilydentistry.com/",
        darkPanel: true,
      },
      {
        name: "NVLX Labs",
        logo: nvlxLabsLogo,
        href: "https://www.nvlxlabs.com/",
        darkPanel: true,
      },
      { name: "eLoop", logo: eloopLogo, href: "https://www.eloopllc.com/" },
      {
        // The post asked for the 29th Infantry Division patch on car 2, so the patch stands in for a logo.
        name: "John Lyon VFW Post 3150",
        logo: infantry29Patch,
        showName: true,
        href: "https://vfw3150.org/",
      },
      {
        // The Blue and Gray Post, Fairfax Station: $250 by PayPal on 29 October 2026. The post's
        // own site (vfw8469.com) no longer loads, so the tile shows the VFW logo and links to
        // the VFW's post locator.
        name: "VFW Post 8469",
        logo: vfwLogo,
        href: "https://www.vfw.org/find-a-post",
        darkPanel: true,
      },
      {
        name: "Somireddy Law Group",
        logo: somireddyLawLogo,
        href: "https://somireddylaw.com/",
      },
      {
        name: "Cruisin Ocean City",
        logo: cruisinOceanCityLogo,
        href: "https://cruisinoceancity.com/",
      },
      {
        name: "Triad Engineering",
        logo: triadEngineeringLogo,
        href: "https://triadeng.com/",
      },
      {
        name: "CellSite Solutions",
        logo: cellsiteSolutionsLogo,
        href: "https://www.cellsitesolutions.com/",
      },
      {
        name: "Yates Desygn",
        logo: yatesDesygnLogo,
        href: "https://yatesdesygn.com/",
      },
      {
        name: "Patterson + Sheridan",
        logo: pattersonSheridanLogo,
        href: "https://www.pattersonsheridan.com/",
      },
      {
        // Falls Church family foundation: $250 gift, noted 7 Nov 2026. No logo or website of its
        // own that we know of, so the name is set in type and is not a link.
        name: "Adele M. Thomas Charitable Foundation, Inc.",
      },
      {
        // GFWC club in Springfield (president Shirley Coling). We showed the car at its meeting on
        // 10 November 2026. Added 11 November 2026; no logo file yet, so the name is set in type.
        name: "Woman’s Club of Springfield",
        href: "https://womansclubofspringfield.org/",
      },
      {
        // Architecture and engineering firm (president Mark Giuliani): $250 by PayPal on
        // 16 November 2026. Logo is the one in his email signature.
        name: "Giuliani Associates Architects",
        logo: giulianiAssociatesLogo,
        href: "https://www.giuliani.com/",
      },
      {
        // Family foundation: $250 gift by check, deposited 21 December 2026. Added 30 December 2026.
        // No logo or website known, so the name is set in type and is not a link.
        name: "Smart Life Family Foundation",
      },
      {
        name: "LUCID Vision Labs",
        logo: lucidLogo,
        href: "https://thinklucid.com/",
        hardware: true,
      },
      {
        // Sponsored the TECHSPEC #91157 lens for the LUCID camera (MOU signed Oct 2026).
        name: "Edmund Optics",
        logo: edmundOpticsLogo,
        href: "https://www.edmundoptics.com/",
        hardware: true,
        darkPanel: true,
      },
      {
        name: "MEAN WELL",
        logo: meanWellLogo,
        href: "https://www.meanwellusa.com/",
        hardware: true,
      },
      {
        name: "Anderson Power",
        logo: andersonPowerLogo,
        href: "https://www.andersonpower.com/",
        hardware: true,
        darkPanel: true,
      },
      { name: "RC4WD", logo: rc4wdLogo, href: "https://www.rc4wd.com/", hardware: true },
      {
        name: "Progressive RC",
        logo: progressiveRcLogo,
        href: "https://www.progressiverc.com/",
        hardware: true,
      },
      { name: "Pixy Cam", logo: pixyCamLogo, href: "https://pixycam.com/", hardware: true },
      { name: "Hitec RC", logo: hitecLogo, href: "https://hitecrcd.com/", hardware: true },
      { name: "OpenMV", logo: openmvLogo, href: "https://openmv.io/", hardware: true },
      {
        name: "Holmes Hobbies",
        logo: holmesHobbiesLogo,
        href: "https://holmeshobbies.com/",
        hardware: true,
      },
      { name: "Orbbec", logo: orbbecLogo, href: "https://www.orbbec.com/", hardware: true },
      { name: "INJORA", logo: injoraLogo, href: "https://www.injora.com/", hardware: true },
      {
        name: "Altitude Hobbies",
        logo: altitudeHobbiesLogo,
        href: "https://www.altitudehobbies.com/",
        hardware: true,
      },
      { name: "Hakko", logo: hakkoLogo, href: "https://www.hakkousa.com/", hardware: true },
      { name: "Savox", logo: savoxLogo, href: "https://www.teamsavox.com/", hardware: true },
      { name: "MISUMI", logo: misumiLogo, href: "https://us.misumi-ec.com/", hardware: true },
      { name: "Andonstar", logo: andonstarLogo, href: "https://andonstar.com/", hardware: true },
      {
        name: "Dino-Lite",
        logo: dinoLiteLogo,
        href: "https://www.dinolite.us/",
        hardware: true,
        darkPanel: true,
      },
      {
        // Donated a FURNO 700 heat gun, fall 2026. Added 31 December 2026; no logo file yet, so the
        // name is set in type.
        name: "Wagner SprayTech",
        href: "https://www.wagnerspraytech.com/",
        hardware: true,
      },
      {
        // Donated a RackMate T1 rack and two shelves for the training computers, fall 2026. Added
        // 31 December 2026; no logo file yet, so the name is set in type.
        name: "DeskPi",
        href: "https://deskpi.com/",
        hardware: true,
      },
    ],
  },
  {
    // People who gave on their own rather than through a company. Shown as names only.
    id: "individual",
    label: "Individual supporters",
    sponsors: [
      // Personal gift by PayPal through the donate page, November 2026.
      { name: "Jenny Kay" },
      // Personal gift by PayPal, 30 November 2026.
      { name: "Vinay Pande" },
    ],
  },
];

/** Everyone who has given, also shown under the board on /about. */
export const SPONSOR_COUNT = sponsorGroups.reduce((n, g) => n + g.sponsors.length, 0);

function LogoLink({ sponsor }: { sponsor: Sponsor }) {
  const inner = sponsor.logo ? (
    <>
      <img
        src={sponsor.logo}
        alt={sponsor.showName ? "" : sponsor.name}
        loading="lazy"
        decoding="async"
        className={sponsor.darkPanel ? "is-dark" : undefined}
      />
      {sponsor.showName ? <span className="wall__cap">{sponsor.name}</span> : null}
    </>
  ) : (
    <span className="wall__type">{sponsor.name}</span>
  );
  return (
    <li>
      {sponsor.href ? (
        <a href={sponsor.href} target="_blank" rel="noopener noreferrer">
          {inner}
        </a>
      ) : (
        inner
      )}
    </li>
  );
}

function LogoRow({ label, size, sponsors }: { label: string; size: string; sponsors: Sponsor[] }) {
  return (
    <div className="aa-grid wall__row">
      <h3>{label}</h3>
      <ul className={`wall__logos wall__logos--${size}`}>
        {sponsors.map((s) => (
          <LogoLink key={s.name} sponsor={s} />
        ))}
      </ul>
    </div>
  );
}

const and = new Intl.ListFormat("en-US", { type: "conjunction" });

export function SponsorWall({ showCta = true }: { showCta?: boolean }) {
  const of = (id: SponsorGroup["id"]) => sponsorGroups.find((g) => g.id === id)?.sponsors ?? [];
  const bronze = of("bronze");
  const people = of("individual").map((s) => s.name);

  return (
    <section id="sponsors" className="aa-sec aa-white wall">
      <div className="aa-wrap">
        <h2 className="aa-head">{SPONSOR_COUNT} sponsors so far.</h2>
        <div className="aa-grid wall__first">
          <h3 className="aa-name">
            <a href={POST28.href} target="_blank" rel="noopener noreferrer">
              American Legion Post{"\u00a0"}28
            </a>
          </h3>
          <p>
            {POST28.place}. The post gave ${POST28.amount.toLocaleString("en-US")} for the car’s
            circuit boards, and its name goes on the car.
          </p>
        </div>
        <LogoRow label="Lab sponsor" size="l" sponsors={of("lab")} />
        <LogoRow label="Gold" size="l" sponsors={of("gold")} />
        <LogoRow label="Silver" size="m" sponsors={of("silver")} />
        <LogoRow label="Bronze" size="s" sponsors={bronze.filter((s) => !s.hardware)} />
        <LogoRow
          label="Bronze, for hardware"
          size="s"
          sponsors={bronze.filter((s) => s.hardware)}
        />
        {people.length ? (
          <p className="wall__people">And {and.format(people)}, who gave on their own.</p>
        ) : null}
        {showCta ? (
          <p className="wall__cta">
            <Link to="/donate" hash="sponsoring" className="aa-btn">
              Sponsor the car
            </Link>
          </p>
        ) : null}
      </div>
    </section>
  );
}
