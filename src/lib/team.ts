/**
 * The decals on /team.
 *
 * Team rule: nobody is named or shown here until they have said yes. They are students, and most
 * are under 18, so for them that means a parent too. `yes` is where that is written down. It never
 * shows on the page, but a name can't be added without it.
 *
 * To add someone, put one line in PUBLISHED. When they graduate, move their name to GRADUATED.
 */
export type Person = {
  name: string;
  does: string;
  /** Who said yes, and when. */
  yes: string;
  /** Sent in by the person themselves: a square picture in public/team/, and their own profile. */
  photo?: string;
  linkedin?: string;
};

/** In the order they appear. */
const PUBLISHED: Person[] = [
  {
    name: "Eshan Gillani",
    does: "President of the nonprofit and the club.",
    yes: "Named on /about as president since the board's consent of December 21, 2026.",
  },
  {
    name: "Aarav Maram",
    does: "Mechanical. Keeps the books too.",
    yes: "Said yes, with a parent's OK where needed; confirmed to us December 21, 2026.",
  },
  {
    name: "Mohan East",
    does: "Mechanical. Won the club’s 2025 deck design contest.",
    yes: "Said yes, with a parent's OK where needed; confirmed to us December 21, 2026.",
  },
  {
    name: "Eshan Iyer",
    does: "Wrote the research paper. Led the team until December 2026.",
    yes: "Named on /the-car as the paper's author.",
  },
  {
    name: "Zaman Zahid",
    does: "Mechanical and CAD.",
    yes: "Said yes, with a parent's OK where needed; confirmed to us December 21, 2026.",
  },
  {
    name: "Nova Kaushik",
    does: "Engineering.",
    yes: "Said yes, with a parent's OK where needed; confirmed to us December 21, 2026.",
  },
  {
    name: "Josh Fields",
    does: "Software. The driving network.",
    yes: "Said yes, with a parent's OK where needed; confirmed to us December 21, 2026.",
  },
  {
    name: "Michael Yaroschuk",
    does: "Leads computer science.",
    yes: "Said yes; confirmed to us December 21, 2026.",
  },
  {
    name: "Tobias Lee-Trusdell",
    does: "Outreach. Sponsors and letters.",
    yes: "Said yes, with a parent's OK where needed; confirmed to us December 21, 2026.",
  },
];

/** A local, uncommitted file can stand in for the list, to see the page before everyone has said yes. */
const draft = import.meta.glob<{ DRAFT: Person[] }>("./team-draft.local.ts", {
  eager: true,
});
export const DECALS = Object.values(draft)[0]?.DRAFT ?? PUBLISHED;

export const GRADUATED = ["Manav Gagvani", "Adi Desai"];
