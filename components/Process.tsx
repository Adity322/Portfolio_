import Reveal from "@/components/Reveal";
import TiltCard from "@/components/TiltCard";

const steps = [
  { n: "01", title: "Understand", text: "Goals, users and the real problem." },
  { n: "02", title: "Design", text: "User flows, UX and responsive UI." },
  { n: "03", title: "Build", text: "Frontend, backend and the database." },
  { n: "04", title: "Integrate", text: "Auth, APIs and real-time services." },
  { n: "05", title: "Deploy", text: "CI/CD and hosting on Vercel and Render." },
  { n: "06", title: "Improve", text: "Speed, fixes and future iterations." },
];

const Flow = () => (
  <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <rect x="3" y="3" width="7" height="7" rx="1.5" /><rect x="14" y="14" width="7" height="7" rx="1.5" /><path d="M10 6.5h4a3 3 0 0 1 3 3V14" />
  </svg>
);

export default function Process() {
  return (
    <section id="process" className="mx-auto max-w-6xl px-6 pb-20 sm:pb-28">
      <Reveal className="text-center">
        <p className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-5 py-2.5 font-mono text-xs font-semibold uppercase tracking-[0.2em]">
          <Flow />
          Process
        </p>
        <h2 className="mt-8 font-display text-4xl font-bold tracking-tight sm:text-6xl">From Idea → Production</h2>
        <p className="mx-auto mt-6 max-w-3xl text-lg text-muted sm:text-xl">
          A repeatable path I follow so projects move forward without guesswork.
        </p>
      </Reveal>

      <div className="relative mt-14 grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6">
        {/* connector line running through the gaps between cards (desktop only) */}
        <span aria-hidden="true" className="absolute inset-x-0 top-[50px] hidden h-px bg-line lg:block" />
        {steps.map((s, i) => (
          <Reveal key={s.n} delay={i * 0.06} className="h-full">
            <TiltCard className="h-full rounded-2xl border border-line bg-surface text-center" tilt={12}>
              <div className="flex h-[50px] justify-center border-b border-line pt-[19px]">
                <span className="grid h-[30px] w-[30px] place-items-center rounded-full border-2 border-fg bg-surface font-mono text-[11px] font-bold">
                  {s.n}
                </span>
              </div>
              <div className="px-4 pb-5 pt-4">
                <h3 className="font-display text-base font-bold tracking-tight">{s.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted">{s.text}</p>
              </div>
            </TiltCard>
          </Reveal>
        ))}
      </div>
    </section>
  );
}