import { useEffect, useMemo, useRef, useState } from "react";
import { analyzeBias, applyAll, applyFinding, groups, type Finding, type Group } from "@/utils/biasAnalyzer";
import { Crowd } from "./Crowd";

const sample =
  "We're looking for a young, energetic rockstar developer to join our team. You're a digital native and a strong cultural fit. Native speaker preferred, Ivy League degree a plus. You should be able-bodied, with the stamina for long days. You'll report to the chairman.";

const nobody = new Set<Group>();
const count = (n: number, one: string, many = `${one}s`) => `${n} ${n === 1 ? one : many}`;

export function Editor() {
  const [text, setText] = useState(sample);
  const [past, setPast] = useState<string[]>([]);
  const [kept, setKept] = useState<string[]>([]);
  const [active, setActive] = useState(-1);
  const [said, setSaid] = useState("");
  const field = useRef<HTMLTextAreaElement>(null);
  const mirror = useRef<HTMLDivElement>(null);

  const found = useMemo(() => analyzeBias(text).filter((f) => !kept.includes(f.term)), [text, kept]);
  const [arrived, setArrived] = useState(false);
  const away = useMemo(() => new Set<Group>(found.map((f) => f.group)), [found]);
  const empty = !text.trim();

  // Everyone is standing when the page opens, then the example's wording sends them down.
  useEffect(() => {
    const t = setTimeout(() => setArrived(true), 1100);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    // The box grows with the post, so the highlights never have to scroll separately.
    const el = field.current;
    if (!el) return;
    const fit = () => {
      el.style.height = "auto";
      el.style.height = `${el.scrollHeight}px`;
    };
    fit();
    document.fonts?.ready.then(fit);
    addEventListener("resize", fit);
    return () => removeEventListener("resize", fit);
  }, [text]);

  useEffect(() => {
    if (!said) return;
    const t = setTimeout(() => setSaid(""), 2500);
    return () => clearTimeout(t);
  }, [said]);

  const write = (next: string) => {
    setPast((p) => [...p.slice(-49), text]);
    setText(next);
    setActive(-1);
  };
  const show = (f: Finding, i: number) => {
    setActive(i);
    field.current?.focus({ preventScroll: true });
    field.current?.setSelectionRange(f.start, f.end);
  };
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setSaid("Copied");
    } catch {
      setSaid("Couldn't copy. Select the text and copy it yourself.");
    }
  };
  const download = () => {
    const url = URL.createObjectURL(new Blob([text], { type: "text/plain" }));
    const a = Object.assign(document.createElement("a"), { href: url, download: "job-post.txt" });
    a.click();
    URL.revokeObjectURL(url);
  };

  const pieces = found.reduce<{ at: number; out: React.ReactNode[] }>(
    (acc, f, i) => {
      acc.out.push(text.slice(acc.at, f.start));
      acc.out.push(
        <mark key={i} className="mark" style={{ "--c": groups[f.group].color } as React.CSSProperties} data-on={i === active || undefined}>
          {text.slice(f.start, f.end)}
        </mark>,
      );
      acc.at = f.end;
      return acc;
    },
    { at: 0, out: [] },
  );
  const type = "whitespace-pre-wrap break-words p-6 text-xl leading-[1.75] md:p-10 md:text-2xl md:leading-[1.75]";

  return (
    <div>
      <Crowd away={arrived ? away : nobody} />
      <div className="relative z-10 grid text-ink lift lg:grid-cols-[1.25fr_1fr]">
        <span aria-hidden="true" className="tape paper p-pink -left-9 -top-2 -rotate-[38deg] max-md:hidden" />
        <span aria-hidden="true" className="tape paper p-purple -right-6 -top-3 rotate-[24deg] max-md:hidden" />
        <div className="paper p-beige flex flex-col rounded-l-lg max-lg:rounded-lg max-lg:rounded-b-none">
          <div className="relative flex-1">
            <div ref={mirror} aria-hidden="true" className={`${type} pointer-events-none absolute inset-0 text-transparent`}>
              {pieces.out}
              {text.slice(pieces.at)}
            </div>
            <textarea
              ref={field}
              value={text}
              spellCheck={false}
              onChange={(e) => {
                setText(e.target.value);
                setActive(-1);
              }}
              onSelect={(e) => {
                const at = e.currentTarget.selectionStart;
                setActive(found.findIndex((f) => at >= f.start && at <= f.end));
              }}
              aria-label="Your job post"
              placeholder="Paste your job post here"
              className={`${type} relative block min-h-[17rem] w-full resize-none overflow-hidden bg-transparent outline-none placeholder:text-ink/70`}
            />
          </div>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-1 border-t border-ink/20 px-6 py-3 font-semibold md:px-10">
            <button type="button" className="link" disabled={empty} onClick={copy}>Copy</button>
            <button type="button" className="link" disabled={empty} onClick={download}>Download</button>
            <button type="button" className="link" disabled={!past.length} onClick={() => { setText(past[past.length - 1]); setPast((p) => p.slice(0, -1)); setActive(-1); }}>Undo</button>
            {empty ? (
              <button type="button" className="link" onClick={() => { setKept([]); write(sample); }}>Use the example</button>
            ) : (
              <button type="button" className="link" onClick={() => { setKept([]); write(""); field.current?.focus(); }}>Clear and paste mine</button>
            )}
            <span role="status" className="text-ink/80">{said}</span>
          </div>
        </div>

        <div className="flex flex-col paper p-pink fold-line rounded-r-lg max-lg:rounded-b-lg max-lg:rounded-r-none">
          <div className="flex min-h-[6.5rem] flex-wrap items-center justify-between gap-3 p-6">
            <p role="status" className="max-w-[18ch] text-2xl font-bold leading-tight">
              {empty ? "Waiting for a job post" : found.length ? `${count(found.length, "phrase")} could push ${count(away.size, "group")} away` : "Everyone's still in the room"}
            </p>
            {found.length > 1 && (
              <button type="button" className="min-h-12 rounded-full bg-ink px-6 font-bold text-milk transition-colors hover:bg-[#4d1f9e]" onClick={() => write(applyAll(text, found))}>Change them all</button>
            )}
          </div>
          {found.length > 0 ? (
            <ul className="thin max-h-[30rem] flex-1 overflow-y-auto border-t border-ink/20 lg:max-h-[34rem]">
              {found.map((f, i) => (
                <li key={`${f.term}-${f.start}`} className={`border-b border-ink/20 p-6 transition-colors ${i === active ? "bg-[#fff4ec]/70" : ""}`}>
                  <button type="button" onClick={() => show(f, i)} className="-mt-2 block min-h-11 w-full text-left text-lg font-bold leading-snug">
                    <span style={{ color: groups[f.group].color }} className="line-through decoration-2">{f.found}</span>{" "}
                    {f.to ? <span>{f.to}</span> : <span className="font-medium">just cut it</span>}
                  </button>
                  <p className="mt-1.5 max-w-[46ch] leading-relaxed text-ink/85">{f.why}</p>
                  <div className="mt-2 flex gap-5 font-semibold">
                    <button type="button" className="link" aria-label={`${f.to ? "Change" : "Cut"} ${f.found}`} onClick={() => write(applyFinding(text, f))}>{f.to ? "Change" : "Cut"}</button>
                    <button type="button" className="link" aria-label={`Keep ${f.found}`} onClick={() => setKept((k) => [...k, f.term])}>Keep</button>
                  </div>
                </li>
              ))}
            </ul>
          ) : (
            !empty && (
              <p className="border-t border-ink/20 p-6 leading-relaxed text-ink/85">
                None of the phrases on the list are left in this post. That isn't proof it's fair, so ask someone unlike you to read it too.
                {kept.length > 0 && (
                  <button type="button" className="link mt-3 block font-semibold" onClick={() => setKept([])}>Show the {count(kept.length, "phrase")} I kept</button>
                )}
              </p>
            )
          )}
        </div>
      </div>
    </div>
  );
}
