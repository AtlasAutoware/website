import { useId, type ReactNode } from "react";
import { SPONSOR_COUNT } from "@/components/SponsorWall";
import { PRESIDENT } from "@/lib/site";

/*
 * How Atlas Autoware fits together. Same boxes and connections as the chart the site has had since
 * October 2026:
 * - TJHSST school program: the Computer Systems Research Lab (CSRL) and the TJ Self-Driving Cars
 *   club, which has a faculty sponsor (not named).
 * - Manav Gagvani and Adi Desai founded Atlas Autoware, a 501(c)(3). Its president is in lib/site.
 * - George Mason University is the lab sponsor; track work is planned at a GMU lab.
 * - Sponsors and donors: the count comes from the sponsor wall.
 * - The rebuild's circuit boards are funded by Post 28's gift and funds on hand.
 *
 * Two drawings: a wide one for 1000px and up, and a stacked one below that.
 */

type Pt = readonly [number, number];
type Size = { title: number; sub: number; titleGap: number; subGap: number; top: number };

const WIDE: Size = { title: 15, sub: 12.5, titleGap: 18, subGap: 16, top: 23 };
const TALL: Size = { title: 17, sub: 15, titleGap: 21, subGap: 19, top: 26 };

function Box({
  at: [x, y],
  w,
  h,
  title,
  sub = [],
  main = false,
  size,
}: {
  at: Pt;
  w: number;
  h: number;
  title: string[];
  sub?: string[];
  main?: boolean;
  size: Size;
}) {
  const last = y + size.top + size.titleGap * (title.length - 1);
  return (
    <g className={main ? "org__box org__box--main" : "org__box"}>
      <rect x={x} y={y} width={w} height={h} />
      {title.map((line, i) => (
        <text key={line} x={x + 13} y={y + size.top + size.titleGap * i} fontSize={size.title}>
          {line}
        </text>
      ))}
      {sub.map((line, i) => (
        <text
          key={line}
          className="org__sub"
          x={x + 13}
          y={last + size.subGap * (i + 1)}
          fontSize={size.sub}
        >
          {line}
        </text>
      ))}
    </g>
  );
}

/** A connection with square corners and an open arrowhead at the end, or none. */
function Wire({ pts, arrow = true }: { pts: Pt[]; arrow?: boolean }) {
  const [ex, ey] = pts[pts.length - 1];
  const [px, py] = pts[pts.length - 2];
  const dx = Math.sign(ex - px);
  const dy = Math.sign(ey - py);
  const bx = ex - dx * 7;
  const by = ey - dy * 7;
  return (
    <g className="org__wire">
      <polyline points={pts.map((p) => p.join(",")).join(" ")} />
      {arrow ? (
        <path d={`M${bx - dy * 5} ${by + dx * 5} L${ex} ${ey} L${bx + dy * 5} ${by - dx * 5}`} />
      ) : null}
    </g>
  );
}

function Note({
  at: [x, y],
  lines,
  end = false,
  size,
}: {
  at: Pt;
  lines: string[];
  end?: boolean;
  size: Size;
}) {
  return (
    <>
      {lines.map((line, i) => (
        <text
          key={line}
          className="org__note"
          x={x}
          y={y + (size.subGap - 1) * i}
          fontSize={size.sub}
          textAnchor={end ? "end" : "start"}
        >
          {line}
        </text>
      ))}
    </>
  );
}

function Svg({
  className,
  w,
  h,
  y = 0,
  children,
}: {
  className: string;
  w: number;
  h: number;
  y?: number;
  children: ReactNode;
}) {
  const id = useId();
  return (
    <svg
      className={className}
      viewBox={`-2 ${y - 2} ${w + 4} ${h + 4}`}
      role="img"
      aria-labelledby={`${id}-t`}
      aria-describedby={`${id}-d`}
    >
      <title id={`${id}-t`}>How Atlas Autoware fits together</title>
      <desc id={`${id}-d`}>
        {`Manav Gagvani and Adi Desai founded Atlas Autoware, a 501(c)(3) nonprofit whose president is ${PRESIDENT}. ` +
          "Its school program at TJHSST is the Computer Systems Research Lab (CSRL) and the TJ Self-Driving Cars club, which has a faculty sponsor. " +
          "It plans track work at a lab of George Mason University, its lab sponsor. " +
          `${SPONSOR_COUNT} sponsors and donors give cash and donated hardware. ` +
          "The car’s circuit boards are funded by American Legion Post 28's gift and funds on hand."}
      </desc>
      {children}
    </svg>
  );
}

const atlas = ["501(c)(3) nonprofit", `${PRESIDENT}, president`];
const donors = [`${SPONSOR_COUNT} on the wall`];

export function OrgChart() {
  return (
    <div className="org">
      <Svg className="org__wide" w={736} h={332} y={22}>
        <rect className="org__group" x={0} y={110} width={252} height={212} />
        <text className="org__school" x={18} y={136} fontSize={WIDE.title}>
          TJHSST
        </text>
        <Box
          size={WIDE}
          at={[18, 150]}
          w={216}
          h={58}
          title={["Computer Systems", "Research Lab (CSRL)"]}
        />
        <Box
          size={WIDE}
          at={[18, 228]}
          w={216}
          h={76}
          title={["TJ Self-Driving", "Cars club"]}
          sub={["faculty sponsor"]}
        />
        <Box
          size={WIDE}
          at={[314, 24]}
          w={180}
          h={76}
          title={["Manav Gagvani", "Adi Desai"]}
          sub={["founders"]}
        />
        <Box
          size={WIDE}
          main
          at={[314, 134]}
          w={180}
          h={74}
          title={["Atlas Autoware"]}
          sub={atlas}
        />
        <Box size={WIDE} at={[314, 294]} w={180} h={58} title={["The car’s", "circuit boards"]} />
        <Box
          size={WIDE}
          at={[584, 24]}
          w={152}
          h={76}
          title={["George Mason", "University"]}
          sub={["lab sponsor"]}
        />
        <Box
          size={WIDE}
          at={[584, 226]}
          w={152}
          h={76}
          title={["Sponsors and", "donors"]}
          sub={donors}
        />

        <Wire
          pts={[
            [404, 100],
            [404, 134],
          ]}
        />
        <Note size={WIDE} at={[413, 121]} lines={["founded"]} />
        <Wire
          arrow={false}
          pts={[
            [252, 164],
            [314, 164],
          ]}
        />
        <Note size={WIDE} at={[262, 182]} lines={["school", "program"]} />
        <Wire
          pts={[
            [494, 164],
            [664, 164],
            [664, 100],
          ]}
        />
        <Note size={WIDE} at={[508, 139]} lines={["track work planned", "at a GMU lab"]} />
        <Wire
          pts={[
            [584, 256],
            [464, 256],
            [464, 208],
          ]}
        />
        <Note size={WIDE} at={[475, 231]} lines={["cash and", "donated hardware"]} />
        <Wire
          pts={[
            [362, 208],
            [362, 294],
          ]}
        />
        <Note
          size={WIDE}
          end
          at={[352, 229]}
          lines={["funded by", "Post 28’s gift", "and funds", "on hand"]}
        />
      </Svg>

      <Svg className="org__tall" w={350} h={668}>
        <Box
          size={TALL}
          at={[82, 0]}
          w={190}
          h={82}
          title={["Manav Gagvani", "Adi Desai"]}
          sub={["founders"]}
        />
        <rect className="org__group" x={24} y={108} width={326} height={156} />
        <text className="org__school" x={38} y={134} fontSize={TALL.title}>
          TJHSST
        </text>
        <Box
          size={TALL}
          at={[38, 148]}
          w={146}
          h={102}
          title={["Computer", "Systems", "Research Lab"]}
          sub={["CSRL"]}
        />
        <Box
          size={TALL}
          at={[194, 148]}
          w={143}
          h={102}
          title={["TJ Self-", "Driving Cars", "club"]}
          sub={["faculty sponsor"]}
        />
        <Box
          size={TALL}
          main
          at={[56, 314]}
          w={246}
          h={82}
          title={["Atlas Autoware"]}
          sub={atlas}
        />
        <Box
          size={TALL}
          at={[0, 474]}
          w={164}
          h={82}
          title={["George Mason", "University"]}
          sub={["lab sponsor"]}
        />
        <Box
          size={TALL}
          at={[186, 474]}
          w={164}
          h={82}
          title={["Sponsors and", "donors"]}
          sub={donors}
        />
        <Box size={TALL} at={[82, 604]} w={190} h={64} title={["The car’s", "circuit boards"]} />

        <Wire
          pts={[
            [82, 40],
            [8, 40],
            [8, 354],
            [56, 354],
          ]}
        />
        <Note size={TALL} at={[16, 32]} lines={["founded"]} />
        <Wire
          arrow={false}
          pts={[
            [187, 264],
            [187, 314],
          ]}
        />
        <Note size={TALL} at={[196, 294]} lines={["school program"]} />
        <Wire
          pts={[
            [112, 396],
            [112, 474],
          ]}
        />
        <Note size={TALL} end at={[103, 419]} lines={["track work", "planned at a", "GMU lab"]} />
        <Wire
          pts={[
            [244, 474],
            [244, 396],
          ]}
        />
        <Note size={TALL} at={[253, 419]} lines={["cash and", "donated", "hardware"]} />
        <Wire
          pts={[
            [175, 396],
            [175, 604],
          ]}
        />
        <Note
          size={TALL}
          at={[184, 577]}
          lines={["funded by Post 28’s", "gift and funds on hand"]}
        />
      </Svg>
    </div>
  );
}
