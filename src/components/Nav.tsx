import { Link, useRouterState } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { Mark } from "@/components/Mark";

const LINKS = [
  { label: "The car", to: "/the-car" },
  { label: "The rebuild", to: "/car-v2" },
  { label: "The team", to: "/team" },
  { label: "Events", to: "/events" },
  { label: "About", to: "/about" },
] as const;

/** Always red. It disappears into red sections and reads as a stripe on white ones. */
export function Nav() {
  const [open, setOpen] = useState(false);
  const button = useRef<HTMLButtonElement>(null);
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  useEffect(() => setOpen(false), [pathname]);

  // Escape closes the sheet and gives focus back; the page behind doesn't scroll while it's open.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      button.current?.focus();
    };
    const wide = window.matchMedia("(min-width: 900px)");
    const onWide = () => wide.matches && setOpen(false);
    document.addEventListener("keydown", onKey);
    wide.addEventListener("change", onWide);
    document.documentElement.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      wide.removeEventListener("change", onWide);
      document.documentElement.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <header className="aa-nav">
        <a href="#main" className="aa-skip">
          Skip to content
        </a>
        <div className="aa-wrap aa-nav__inner">
          <Link to="/" className="aa-brand">
            <Mark />
            <span>Atlas Autoware</span>
          </Link>
          <nav className="aa-nav__links" aria-label="Main">
            {LINKS.map(({ label, to }) => (
              <Link
                key={to}
                to={to}
                className="aa-nav__link"
                activeProps={{ "aria-current": "page" }}
              >
                {label}
              </Link>
            ))}
          </nav>
          <Link to="/donate" className="aa-btn" activeProps={{ "aria-current": "page" }}>
            Donate
          </Link>
          <button
            ref={button}
            type="button"
            className="aa-burger"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="aa-sheet"
            onClick={() => setOpen((v) => !v)}
          >
            <span />
          </button>
        </div>
      </header>
      {open ? (
        <nav id="aa-sheet" className="aa-sheet" aria-label="Menu">
          {[{ label: "Home", to: "/" } as const, ...LINKS].map(({ label, to }) => (
            <Link
              key={to}
              to={to}
              className="aa-step"
              activeOptions={{ exact: to === "/" }}
              activeProps={{ "aria-current": "page" }}
              onClick={() => setOpen(false)}
            >
              {label}
            </Link>
          ))}
        </nav>
      ) : null}
    </>
  );
}
