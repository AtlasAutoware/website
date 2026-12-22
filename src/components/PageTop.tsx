import type { ReactNode } from "react";

/** The red top every page starts with: one headline, one lead, then white. */
export function PageTop({
  title,
  lead,
  size = "display",
  children,
  className = "",
}: {
  title: ReactNode;
  lead?: ReactNode;
  size?: "display" | "head";
  children?: ReactNode;
  className?: string;
}) {
  return (
    <header className={`aa-top aa-red ${className}`}>
      <div className="aa-wrap">
        <h1 className={size === "display" ? "aa-display" : "aa-head"}>{title}</h1>
        {lead ? <p className="aa-lead aa-top__lead">{lead}</p> : null}
        {children}
      </div>
    </header>
  );
}

/** A line break that only applies when headlines are set wide (900px and up). */
export function Br() {
  return (
    <>
      {" "}
      <br className="aa-br" />
    </>
  );
}
