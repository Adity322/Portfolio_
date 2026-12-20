import Reveal from "@/components/Reveal";
import TiltCard from "@/components/TiltCard";
import { experience } from "@/lib/data";

const Calendar = () => (
  <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <rect x="3.5" y="5" width="17" height="15" rx="2" /><path d="M3.5 10h17M8 3v4M16 3v4" />
  </svg>
);

export default function Experience() {
  return (
    <section id="experience" className="mx-auto max-w-6xl px-6 py-20 sm:py-28">
      <Reveal className="text-center">
        <h2 className="font-display text-4xl font-bold tracking-tight sm:text-6xl">Professional Experience</h2>
        <p className="mt-5 text-lg text-muted">A concise history of where I have built products in production.</p>
      </Reveal>

      <div className="relative mx-auto mt-14 max-w-5xl pl-9 sm:pl-14">
        <span aria-hidden="true" className="absolute bottom-0 left-[11px] top-3 w-px bg-line sm:left-[15px]" />
        <ol className="space-y-8">
          {experience.map((e) => (
            <li key={e.company} className="relative">
              <span aria-hidden="true" className="absolute -left-9 top-8 grid h-6 w-6 place-items-center rounded-full border-2 border-fg bg-bg sm:-left-14 sm:h-7 sm:w-7">
                <span className="h-2 w-2 rounded-full bg-fg" />
              </span>
              <Reveal>
                <TiltCard className="rounded-3xl border border-line bg-surface p-6 sm:p-8" tilt={4}>
                  <p className="inline-flex items-center gap-2 rounded-full border border-line bg-bg px-4 py-2 text-sm font-semibold">
                    <Calendar />{e.period.replace(" to ", " – ")}
                  </p>
                  <h3 className="mt-5 font-display text-2xl font-bold tracking-tight sm:text-3xl">{e.title} — {e.company}</h3>
                  <ul className="mt-4 list-disc space-y-2 pl-5 text-muted marker:text-fg">
                    {e.points.map((pt) => <li key={pt}>{pt}</li>)}
                  </ul>
                  <p className="mt-6 flex flex-wrap gap-2">
                    {e.tags.map((t) => <span key={t} className="rounded-md border border-line bg-bg px-3 py-1.5 text-sm font-medium">{t}</span>)}
                  </p>
                </TiltCard>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
