import type { ReactNode } from "react";
import type { Group } from "@/utils/biasAnalyzer";

const K = "#1E1238";

/** One applicant, drawn from circles and arches in a 120 x 220 box, feet on the bottom edge. */
const Person = ({ skin, shirt, h = 150, hair, extra }: { skin: string; shirt: string; h?: number; hair?: ReactNode; extra?: ReactNode }) => {
  const top = 220 - h;
  return (
    <>
      <path d={`M18 220V${top + 82}a42 42 0 0 1 84 0V220Z`} fill={shirt} />
      <rect x="50" y={top + 34} width="20" height="24" fill={skin} />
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

/** `peek` is how far each person drops so only their eyes and hair show, as a share of their height. */
const people: { group: Group; peek: number; art: ReactNode }[] = [
  { group: "gender", peek: 60, art: <Person skin="#A86742" shirt="#E8442E" h={158} hair={<><circle cy="-29" r="11" fill={K} />{cap(K)}</>} /> },
  { group: "age", peek: 55, art: <Person skin="#E3AE86" shirt="#14806F" h={148} hair={<>{cap("#D9D6E2")}<circle cx="-8" cy="2" r="8" fill="none" stroke={K} strokeWidth="2.4" /><circle cx="8" cy="2" r="8" fill="none" stroke={K} strokeWidth="2.4" /></>} /> },
  { group: "background", peek: 66, art: <Person skin="#8C5433" shirt="#7A3FD0" h={172} hair={<><path d="M-28 -4Q-30 -34 0 -35Q30 -34 28 -4Q14 -20 0 -22Q-14 -20 -28 -4Z" fill="#F4F0FF" /><path d="M-22 8Q-20 28 0 28Q20 28 22 8Q12 18 0 17Q-12 18 -22 8Z" fill={K} /></>} /> },
  {
    group: "ability", peek: 52,
    art: (
      <Person skin="#C98A5E" shirt="#1D5FD1" h={142} hair={cap("#5B2A17")}
        extra={<><path d="M24 128V190H98" fill="none" stroke={K} strokeWidth="7" strokeLinecap="round" /><circle cx="52" cy="188" r="28" fill="#fff" stroke={K} strokeWidth="7" /><circle cx="52" cy="188" r="5" fill={K} /><circle cx="100" cy="208" r="8" fill="#fff" stroke={K} strokeWidth="6" /></>} />
    ),
  },
  { group: "class", peek: 60, art: <Person skin="#F0C4A0" shirt="#B5348B" h={160} hair={<path d="M-26 6V-6a26 26 0 0 1 52 0V6l-6 -12H-20Z" fill="#8A3A12" />} extra={<path d="M38 112V220M82 112V220" stroke="#FFD95A" strokeWidth="9" />} /> },
  { group: "gender", peek: 63, art: <Person skin="#D79B6E" shirt="#F47A61" h={166} hair={<><path d="M-30 44V-4a30 30 0 0 1 60 0V44H20V-6Q0 -4 -10 -14Q-14 -4 -20 -2V44Z" fill={K} /></>} /> },
  { group: "background", peek: 57, art: <Person skin="#E0AA80" shirt="#A77BE8" h={152} hair={<path fillRule="evenodd" d="M-34 46Q-36 -34 0 -34Q36 -34 34 46ZM0 -19a20 20 0 1 0 .1 0Z" fill="#4B1E94" />} /> },
  { group: "ability", peek: 64, art: <Person skin="#7B4A2E" shirt="#5C93F2" h={168} hair={<>{cap(K)}<rect x="-20" y="-5" width="17" height="13" rx="5" fill={K} /><rect x="3" y="-5" width="17" height="13" rx="5" fill={K} /></>} extra={<path d="M106 130L114 220" stroke="#fff" strokeWidth="6" strokeLinecap="round" />} /> },
  { group: "age", peek: 50, art: <Person skin="#C78558" shirt="#3FB09C" h={138} hair={<><circle cx="-20" cy="-10" r="10" fill="#EDEBF2" /><circle cx="20" cy="-10" r="10" fill="#EDEBF2" /><circle cy="-24" r="12" fill="#EDEBF2" /></>} /> },
  { group: "class", peek: 59, art: <Person skin="#A0643F" shirt="#DE72BB" h={156} hair={<path d="M-27 -6a27 25 0 0 1 54 0H40v7H-27Z" fill="#FFD95A" />} /> },
];

/** Applicants stand on the job post. A group ducks out of sight while wording aimed against it remains. */
export function Crowd({ away }: { away: Set<Group> }) {
  return (
    <div aria-hidden="true" className="relative z-0 flex items-end justify-between overflow-hidden px-3 md:px-8">
      {people.map((p, i) => {
        const gone = away.has(p.group);
        return (
          <svg
            key={i}
            viewBox="0 0 120 220"
            className={`person h-auto w-[19%] max-w-[8.5rem] md:w-[9.6%] ${i > 4 ? "hidden md:block" : ""}`}
            style={{ transform: gone ? `translateY(${p.peek}%)` : "none", transitionDelay: `${(i % 5) * 60}ms` }}
          >
            {p.art}
          </svg>
        );
      })}
    </div>
  );
}
