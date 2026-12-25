import { Editor } from "@/components/Editor";
import { Shredder } from "@/components/Shredder";
import { Swaps } from "@/components/Swaps";
import { groups, phrases, type Group } from "@/utils/biasAnalyzer";

const total = Object.values(phrases).flat().length;

const Index = () => (
  <div className="paper p-table table-top">
    <header className="mx-auto flex max-w-[88rem] items-center justify-between px-5 py-5 md:px-10">
      <a href="/" className="flex min-h-11 items-center text-2xl font-extrabold tracking-tight">BiasBuster</a>
      <a href="#phrases" className="link font-semibold">See every phrase</a>
    </header>
    <main>
      <section className="mx-auto max-w-[88rem] px-3 pb-24 pt-6 md:px-10 md:pt-10">
        <div className="flex flex-wrap items-end justify-between gap-x-16 gap-y-5 px-2 pb-8 md:px-0 md:pb-10">
          <h1 className="max-w-[12ch] text-5xl font-extrabold leading-[0.95] tracking-[-0.03em] md:text-7xl lg:text-[5.75rem] [@media(max-height:500px)]:max-w-none [@media(max-height:500px)]:text-5xl">Who does your job post leave out?</h1>
          <p className="max-w-[34ch] text-lg leading-relaxed text-milk/80 md:text-xl">Some words quietly tell good people not to apply. Fix the wording and watch them stand back up.</p>
        </div>
        <Editor />
      </section>

      <section id="phrases" className="border-t border-white/10">
        <div className="mx-auto max-w-[88rem] px-5 py-20 md:px-10 md:py-28">
          <h2 className="max-w-[16ch] text-4xl font-extrabold leading-none tracking-[-0.02em] md:text-6xl">The whole list, out in the open</h2>
          <p className="mt-5 max-w-[56ch] text-lg leading-relaxed text-milk/80">
            BiasBuster looks for these {total} phrases and nothing else. It doesn't understand context, so "strong password" gets flagged too. Keep what you mean and change what you don't. Press any phrase to see its swap.
          </p>
          <dl className="mt-14 md:mt-20">
            {(Object.keys(groups) as Group[]).map((g) => (
              <div key={g} className="grid gap-4 border-t border-white/20 py-8 md:grid-cols-[20rem_1fr] md:gap-10">
                <dt className="flex items-start gap-4 text-2xl font-bold leading-tight">
                  <span aria-hidden="true" className={`paper mt-0.5 h-8 w-6 flex-none rounded-t-full shadow-[0_0_0_2px_#fffaf2] ${groups[g].paper}`} />
                  {groups[g].label}
                </dt>
                <dd><Swaps group={g} /></dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="mx-auto grid max-w-[88rem] items-center gap-12 px-5 py-20 md:grid-cols-[1.2fr_1fr] md:px-10 md:py-28">
        <div>
        <h2 className="max-w-[12ch] text-4xl font-extrabold leading-none tracking-[-0.02em] md:text-6xl">Your post stays with you</h2>
        <p className="mt-6 max-w-[46ch] text-xl leading-relaxed text-milk/80">
          The check runs in your browser. Nothing you paste is uploaded, saved or used to train anything. It reads English only for now.
        </p>
        </div>
        <Shredder />
      </section>
    </main>
    <footer className="mx-auto flex max-w-[88rem] flex-wrap justify-between gap-3 border-t border-white/15 px-5 py-8 font-semibold md:px-10">
      <p>Built by Akash Lakhwan</p>
      <a className="link" href="https://github.com/SUPREME-AKASH-DEVELOPER/BiasBuster">Suggest a phrase on GitHub</a>
    </footer>
  </div>
);

export default Index;
