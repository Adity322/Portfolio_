import Reveal from "@/components/Reveal";
import TiltCard from "@/components/TiltCard";
import { education } from "@/lib/data";

const svg = { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.8, strokeLinecap: "round" as const, strokeLinejoin: "round" as const, "aria-hidden": true };

const icons: Record<string, React.ReactNode> = {
  cap: <svg {...svg} className="h-6 w-6"><path d="M2 9.5 12 5l10 4.5-10 4.5L2 9.5Z" /><path d="M6 11.5V16c0 1.2 2.7 3 6 3s6-1.8 6-3v-4.5M22 9.5V15" /></svg>,
  award: <svg {...svg} className="h-6 w-6"><circle cx="12" cy="9" r="5" /><path d="m8.5 13.5-1.5 7 5-2.5 5 2.5-1.5-7" /></svg>,
  book: <svg {...svg} className="h-6 w-6"><path d="M12 6.5C10 5 7 4.5 3.5 5v13c3.5-.5 6.5 0 8.5 1.5 2-1.5 5-2 8.5-1.5V5C17 4.5 14 5 12 6.5ZM12 6.5v13" /></svg>,
  pin: <svg {...svg} className="h-6 w-6"><path d="M12 21s6.5-5.6 6.5-11a6.5 6.5 0 0 0-13 0c0 5.4 6.5 11 6.5 11Z" /><circle cx="12" cy="10" r="2.5" /></svg>,
};

const Calendar = () => (
  <svg {...svg} className="h-5 w-5"><rect x="3.5" y="5" width="17" height="15" rx="2" /><path d="M3.5 10h17M8 3v4M16 3v4" /></svg>
);
const Cap = () => (
  <svg {...svg} className="h-4 w-4"><path d="M2 9.5 12 5l10 4.5-10 4.5L2 9.5Z" /><path d="M6 11.5V16c0 1.2 2.7 3 6 3s6-1.8 6-3v-4.5M22 9.5V15" /></svg>
);

export default function Education() {
  const odd = education.length % 2 === 1;
  return (
    <section id="education" className="mx-auto max-w-6xl px-6 pb-20 sm:pb-28">
      <Reveal className="text-center">
        <p className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-5 py-2.5 font-mono text-xs font-semibold uppercase tracking-[0.2em]">
          <Cap />
          Education
        </p>
        <h2 className="mt-8 font-display text-4xl font-bold tracking-tight sm:text-6xl">Education</h2>
        <p className="mx-auto mt-6 max-w-3xl text-lg text-muted sm:text-xl">
          Academic background — kept brief, professional in front.
        </p>
      </Reveal>

      <div className="mt-14 grid gap-4 md:grid-cols-2">
        {education.map((e, i) => (
          <Reveal key={e.degree} delay={i * 0.08} className={odd && i === education.length - 1 ? "md:col-span-2" : ""}>
            <TiltCard className="h-full rounded-3xl border border-line bg-surface p-6 sm:p-8" tilt={12}>
              <div className="flex items-start justify-between gap-4">
                <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl border border-line bg-bg">
                  {icons[e.icon] ?? icons.cap}
                </span>
                <div className="flex flex-col items-end gap-2">
                  <p className="flex items-center gap-2 font-semibold"><Calendar />{e.period}</p>
                  <span className="rounded border border-line bg-bg px-3 py-1 text-xs font-semibold">{e.badge}</span>
                </div>
              </div>
              <h3 className="mt-6 font-display text-xl font-bold tracking-tight sm:text-2xl">{e.degree}</h3>
              <p className="mt-2 font-semibold sm:text-lg">{e.school}</p>
              <p className="mt-4 leading-relaxed text-muted">{e.text}</p>
              <p className="mt-6 flex flex-wrap gap-2.5">
                {e.tags.map((t) => (
                  <span key={t} className="rounded border border-line bg-bg px-3.5 py-2 text-xs font-medium">{t}</span>
                ))}
              </p>
            </TiltCard>
          </Reveal>
        ))}
      </div>
    </section>
  );
}