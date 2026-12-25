export const groups = {
  gender: { name: "Women", label: "Gendered words", color: "#A82C5C", paper: "p-rose", dark: true },
  age: { name: "Older and younger people", label: "Age", color: "#7A5320", paper: "p-tan", dark: false },
  background: { name: "People from elsewhere", label: "Culture and language", color: "#6126C4", paper: "p-purple", dark: true },
  ability: { name: "Disabled people", label: "Body and ability", color: "#4A4454", paper: "p-beige", dark: false },
  class: { name: "People without the 'right' school", label: "School and class", color: "#84237A", paper: "p-pink", dark: false },
} as const;

export type Group = keyof typeof groups;

interface Entry {
  term: string;
  /** What to write instead. An empty string means the word can simply go. */
  to: string;
  why: string;
}

const coded = "Reads as masculine-coded, which can make women less likely to apply.";
const gendered = "Names one gender for a job anyone can do.";

export const phrases: Record<Group, Entry[]> = {
  gender: [
    { term: "rockstar", to: "skilled", why: coded },
    { term: "rockstars", to: "skilled people", why: coded },
    { term: "ninja", to: "expert", why: coded },
    { term: "ninjas", to: "experts", why: coded },
    { term: "dominant", to: "leading", why: coded },
    { term: "assertive", to: "confident", why: coded },
    { term: "ambitious", to: "motivated", why: coded },
    { term: "strong", to: "good", why: coded },
    { term: "guys", to: "team", why: "Many people hear this as men only." },
    { term: "chairman", to: "chairperson", why: gendered },
    { term: "salesman", to: "salesperson", why: gendered },
    { term: "salesmen", to: "salespeople", why: gendered },
    { term: "businessman", to: "businessperson", why: gendered },
    { term: "businessmen", to: "businesspeople", why: gendered },
    { term: "foreman", to: "supervisor", why: gendered },
    { term: "foremen", to: "supervisors", why: gendered },
    { term: "fireman", to: "firefighter", why: gendered },
    { term: "policeman", to: "police officer", why: gendered },
    { term: "workmanship", to: "craft", why: gendered },
    { term: "manpower", to: "staff", why: gendered },
    { term: "man hours", to: "work hours", why: gendered },
    { term: "man-hours", to: "work hours", why: gendered },
    { term: "manmade", to: "artificial", why: gendered },
    { term: "mankind", to: "humanity", why: gendered },
  ],
  age: [
    { term: "young", to: "", why: "Tells older applicants not to bother. The job rarely needs an age." },
    { term: "energetic", to: "motivated", why: "Often read as a polite way to say young." },
    { term: "high energy", to: "motivated", why: "Often read as a polite way to say young." },
    { term: "dynamic", to: "adaptable", why: "Often read as a polite way to say young." },
    { term: "digital native", to: "confident user of digital tools", why: "Means people who grew up online, so it rules out everyone older. Ask for the skill." },
    { term: "digital natives", to: "confident users of digital tools", why: "Means people who grew up online, so it rules out everyone older. Ask for the skill." },
    { term: "recent graduate", to: "early-career applicant", why: "Leaves out people who changed careers or graduated later." },
    { term: "recent graduates", to: "early-career applicants", why: "Leaves out people who changed careers or graduated later." },
    { term: "mature", to: "dependable", why: "Hints at an age rather than a quality." },
  ],
  background: [
    { term: "native speaker", to: "fluent speaker", why: "Rules out fluent people who learned the language later." },
    { term: "native speakers", to: "fluent speakers", why: "Rules out fluent people who learned the language later." },
    { term: "cultural fit", to: "match for how we work", why: "Vague enough to mean 'people like us'. Say which values matter." },
    { term: "culture fit", to: "match for how we work", why: "Vague enough to mean 'people like us'. Say which values matter." },
    { term: "articulate", to: "clear", why: "Often lands as surprise that someone speaks well." },
    { term: "well-spoken", to: "clear", why: "Often means a particular accent." },
    { term: "westernized", to: "", why: "Judges a culture, not a skill." },
    { term: "nontraditional", to: "varied", why: "Assumes one background is the normal one." },
  ],
  ability: [
    { term: "able-bodied", to: "able to do the tasks listed", why: "Excludes disabled people outright. List the tasks instead." },
    { term: "physically fit", to: "able to do the tasks listed", why: "Excludes disabled people who can do the job. List the tasks instead." },
    { term: "active lifestyle", to: "interest in the work", why: "Asks about life outside work, and assumes one kind of body." },
    { term: "stamina", to: "focus", why: "Can put off people with a health condition who'd do the job well." },
    { term: "attractive", to: "professional", why: "Judges a body, not the work." },
    { term: "presentable appearance", to: "professional manner", why: "Judges looks. Describe the conduct you need." },
  ],
  class: [
    { term: "ivy league", to: "relevant", why: "Picks for family money as much as ability." },
    { term: "prestigious", to: "relevant", why: "Prestige isn't a skill. Say what they need to know." },
    { term: "top-tier school", to: "relevant course", why: "Shuts out able people who studied elsewhere, or taught themselves." },
    { term: "top-tier university", to: "relevant course", why: "Shuts out able people who studied elsewhere, or taught themselves." },
    { term: "world-class university", to: "relevant course", why: "Shuts out able people who studied elsewhere, or taught themselves." },
    { term: "elite institution", to: "relevant course", why: "Shuts out able people who studied elsewhere, or taught themselves." },
  ],
};

export interface Finding extends Entry {
  group: Group;
  start: number;
  end: number;
  found: string;
}

const all = (Object.keys(phrases) as Group[])
  .flatMap((group) => phrases[group].map((p) => ({ ...p, group })))
  .sort((a, b) => b.term.length - a.term.length);
const byTerm = new Map(all.map((p) => [p.term, p]));
const escape = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
// Whole words only, longest first: "suburban" and "strongly" are left alone.
const pattern = new RegExp(`(?<![\\w-])(${all.map((p) => escape(p.term).replace(/ /g, "\\s+")).join("|")})(?![\\w-])`, "gi");

export function analyzeBias(text: string): Finding[] {
  return [...text.matchAll(pattern)].map((m) => {
    const entry = byTerm.get(m[0].toLowerCase().replace(/\s+/g, " "))!;
    return { ...entry, found: m[0], start: m.index!, end: m.index! + m[0].length };
  });
}

/** Swap one phrase, keeping capitals, commas and a/an right. */
export function applyFinding(text: string, f: Finding): string {
  let before = text.slice(0, f.start);
  let after = text.slice(f.end);
  let word = f.to;
  const capital = /^\p{Lu}/u.test(f.found) && f.term !== "ivy league" || /(^|[.!?]\s+|\n)$/.test(before);
  if (!word) {
    after = after.replace(/^,?[ \t]+/, "");
    if (!/^\w/.test(after)) before = before.replace(/[ \t]+$/, "");
    if (capital) after = after.charAt(0).toUpperCase() + after.slice(1);
  } else if (capital) {
    word = word.charAt(0).toUpperCase() + word.slice(1);
  }
  const next = word || after;
  before = before.replace(/\b(a)n?(\s+)$/i, (_, a: string, gap: string) => a + (/^[aeiou]/i.test(next) ? "n" : "") + gap);
  return before + word + after;
}

/** Works from the end so earlier positions stay valid. */
export const applyAll = (text: string, list: Finding[]) => [...list].sort((a, b) => b.start - a.start).reduce(applyFinding, text);
