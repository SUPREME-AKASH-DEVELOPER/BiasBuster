import { useState } from "react";
import { groups, phrases, type Group } from "@/utils/biasAnalyzer";

/** Every phrase in a group. Pressing one turns it into the wording to use instead. */
export function Swaps({ group }: { group: Group }) {
  const [open, setOpen] = useState<string[]>([]);
  return (
    <ul className="flex flex-wrap gap-2.5">
      {phrases[group].map(({ term, to }) => {
        const on = open.includes(term);
        return (
          <li key={term}>
            <button
              type="button"
              aria-pressed={on}
              onClick={() => setOpen((o) => (on ? o.filter((t) => t !== term) : [...o, term]))}
              className="swap min-h-11 rounded-2xl border-2 px-4 text-left text-lg font-semibold"
              style={{ "--c": groups[group].color } as React.CSSProperties}
            >
              {on ? (
                <>
                  <s className="font-normal opacity-80">{term}</s> {to || "just cut it"}
                </>
              ) : (
                term
              )}
            </button>
          </li>
        );
      })}
    </ul>
  );
}
