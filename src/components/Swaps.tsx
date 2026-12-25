import { useState } from "react";
import { groups, phrases, type Group } from "@/utils/biasAnalyzer";

/** Every phrase in a group, each on a slip of paper. Turn one over for the wording to use instead. */
export function Swaps({ group }: { group: Group }) {
  const [open, setOpen] = useState<string[]>([]);
  return (
    <ul className="flex flex-wrap gap-2.5">
      {phrases[group].map(({ term, to }) => {
        const on = open.includes(term);
        return (
          <li key={term}>
            <button type="button" aria-pressed={on} onClick={() => setOpen((o) => (on ? o.filter((t) => t !== term) : [...o, term]))} className="slip">
              <span key={String(on)} className={`paper ${on ? `${groups[group].paper} ${groups[group].dark ? "text-milk" : "text-ink"}` : "p-black text-milk"}`}>
                {on ? <span><s className="font-normal opacity-80">{term}</s> {to || "just cut it"}</span> : term}
              </span>
            </button>
          </li>
        );
      })}
    </ul>
  );
}
