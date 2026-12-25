import type { ReactNode } from "react";
import type { Group } from "@/utils/biasAnalyzer";

const K = "#1d1420";
const PURPLE = "#6a2bd0";
const PINK = "#eab0c2";
const ROSE = "#b0446f";
const BEIGE = "#e6d6bb";
const TAN = "#b99f78";
const GREY = "#6a6570";

/** One applicant, cut from paper: circles and arches in a 120 x 220 box, feet on the bottom edge. */
const Person = ({ skin, shirt, h = 150, hair, extra }: { skin: string; shirt: string; h?: number; hair?: ReactNode; extra?: ReactNode }) => {
  const top = 220 - h;
  const body = `M18 224V${top + 82}a42 42 0 0 1 84 0V224Z`;
  return (
    <>
      {/* The white edge left by the scissors. */}
      <g fill="#fffaf2" stroke="#fffaf2" strokeWidth="9" strokeLinejoin="round" strokeLinecap="round">
        <path d={body} />
        <g transform={`translate(60 ${top + 18})`} className="edge"><circle r="24" />{hair}</g>
        {extra}
      </g>
      <path d={body} fill={shirt} />
      <path d={body} className="grain" />
      <rect x="50" y={top + 34} width="20" height="24" fill={skin} />
      <path d={`M50 ${top + 48}q10 8 20 0v-6h-20z`} fill={K} opacity=".18" />
      <g transform={`translate(60 ${top + 18})`}>
        <circle r="24" fill={skin} />
        {hair}
        <circle cx="-8" cy="2" r="2.6" fill={K} />
        <circle cx="8" cy="2" r="2.6" fill={K} />
        <path d="M-6 10q6 6 12 0" fill="none" stroke={K} strokeWidth="2.6" strokeLinecap="round" />
      </g>
      {extra}
    </>
  );
};

const cap = (fill: string) => <path d="M-25 -2a25 25 0 0 1 50 0q-12 -14 -28 -13q-14 1 -22 13Z" fill={fill} />;

const people: { group: Group; art: ReactNode }[] = [
  { group: "gender", art: <Person skin="#A86742" shirt={PINK} h={158} hair={<><circle cy="-29" r="11" fill={K} />{cap(K)}</>} /> },
  { group: "age", art: <Person skin="#E3AE86" shirt={PURPLE} h={148} hair={<>{cap("#D9D6E2")}<circle cx="-8" cy="2" r="8" fill="none" stroke={K} strokeWidth="2.4" /><circle cx="8" cy="2" r="8" fill="none" stroke={K} strokeWidth="2.4" /></>} /> },
  { group: "background", art: <Person skin="#8C5433" shirt={BEIGE} h={172} hair={<><path d="M-28 -4Q-30 -34 0 -35Q30 -34 28 -4Q14 -20 0 -22Q-14 -20 -28 -4Z" fill="#F4EDE1" /><path d="M-22 8Q-20 28 0 28Q20 28 22 8Q12 18 0 17Q-12 18 -22 8Z" fill={K} /></>} /> },
  {
    group: "ability",
    art: (
      <Person skin="#C98A5E" shirt={ROSE} h={142} hair={cap("#5B2A17")}
        extra={<><path d="M24 128V190H98" fill="none" stroke={K} strokeWidth="7" strokeLinecap="round" /><circle cx="52" cy="188" r="28" fill="#fff" stroke={K} strokeWidth="7" /><circle cx="52" cy="188" r="5" fill={K} /><circle cx="100" cy="208" r="8" fill="#fff" stroke={K} strokeWidth="6" /></>} />
    ),
  },
  { group: "class", art: <Person skin="#F0C4A0" shirt={GREY} h={160} hair={<path d="M-26 6V-6a26 26 0 0 1 52 0V6l-6 -12H-20Z" fill="#8A3A12" />} extra={<path d="M38 112V220M82 112V220" stroke={PINK} strokeWidth="9" />} /> },
  { group: "gender", art: <Person skin="#D79B6E" shirt={PURPLE} h={166} hair={<path d="M-30 44V-4a30 30 0 0 1 60 0V44H20V-6Q0 -4 -10 -14Q-14 -4 -20 -2V44Z" fill={K} />} /> },
  { group: "background", art: <Person skin="#E0AA80" shirt={PINK} h={152} hair={<path fillRule="evenodd" d="M-34 46Q-36 -34 0 -34Q36 -34 34 46ZM0 -19a20 20 0 1 0 .1 0Z" fill="#4B1E94" />} /> },
  { group: "ability", art: <Person skin="#7B4A2E" shirt={TAN} h={168} hair={<>{cap(K)}<rect x="-20" y="-5" width="17" height="13" rx="5" fill={K} /><rect x="3" y="-5" width="17" height="13" rx="5" fill={K} /></>} extra={<path d="M106 130L114 220" stroke="#fff" strokeWidth="6" strokeLinecap="round" />} /> },
  { group: "age", art: <Person skin="#C78558" shirt={ROSE} h={138} hair={<><circle cx="-20" cy="-10" r="10" fill="#EDEBF2" /><circle cx="20" cy="-10" r="10" fill="#EDEBF2" /><circle cy="-24" r="12" fill="#EDEBF2" /></>} /> },
  { group: "class", art: <Person skin="#A0643F" shirt={BEIGE} h={156} hair={<path d="M-27 -6a27 25 0 0 1 54 0H40v7H-27Z" fill={PURPLE} />} /> },
];

/** Applicants stand up out of the job post like a pop-up book. A group folds flat while wording aimed against it remains. */
export function Crowd({ away }: { away: Set<Group> }) {
  return (
    <div aria-hidden="true" className="crowd relative z-0 -mb-1 flex items-end justify-between px-4 md:px-10">
      <svg className="absolute h-0 w-0"><defs><pattern id="grain" width="420" height="420" patternUnits="userSpaceOnUse"><image href="/paper/crumple.webp" width="420" height="420" /></pattern></defs></svg>
      {people.map((p, i) => (
        <svg
          key={i}
          viewBox="0 -14 120 234"
          data-gone={away.has(p.group)}
          className={`person h-auto w-[19%] max-w-[8.5rem] md:w-[9.4%] ${i > 4 ? "hidden md:block" : ""}`}
          style={{ transitionDelay: `${(i % 5) * 70}ms` }}
        >
          <g className="sway" style={{ animationDelay: `${i * -1.3}s` }}>{p.art}</g>
        </svg>
      ))}
    </div>
  );
}
