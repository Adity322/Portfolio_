import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import { getProject, getProjects } from "@/lib/mdx";
import TiltCard from "@/components/TiltCard";
import ScrollProgress from "@/components/ScrollProgress";

export function generateStaticParams() {
  return getProjects().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const p = getProject((await params).slug);
  return p ? { title: `${p.meta.title} | Aditya Kumar Singh`, description: p.meta.summary } : {};
}

const inline = { p: ({ children }: { children?: React.ReactNode }) => <>{children}</> };
const card = "rounded-3xl border border-line bg-surface p-6 sm:p-7";
const row = "rounded-2xl border border-line bg-surface px-6 py-4";
const h2 = "mt-20 font-display text-4xl font-semibold tracking-tight sm:text-5xl";
const chip = "rounded-md border border-line bg-bg px-3 py-1.5 text-sm font-medium";

function sections(content: string) {
  const out: Record<string, string> = {};
  content.split(/^## /m).filter((s) => s.trim()).forEach((s) => {
    const nl = s.indexOf("\n");
    out[s.slice(0, nl).trim().toLowerCase()] = s.slice(nl + 1).trim();
  });
  return out;
}
const bullets = (b = "") => b.split("\n").filter((l) => l.trim().startsWith("- ")).map((l) => l.trim().slice(2));

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const p = getProject((await params).slug);
  if (!p) notFound();
  const { meta, content } = p;
  const sec = sections(content);
  const internship = meta.category === "Client work";
  const built = bullets(sec["what i built"]);
  const problemText = sec["a problem i solved"];
  const closing = sec["what i learned"] ?? sec["what i would do next"];
  const closingTitle = sec["what i learned"] ? "What I Learned" : "What I Would Do Next";
  const groups = meta.stackGroups ?? [{ title: "Stack", items: meta.stack }];
  const more = getProjects().filter((x) => x.slug !== meta.slug).slice(0, 3);
  const hasPSO = meta.problem && meta.solution;

  return (
    <main className="mx-auto max-w-4xl px-6 pb-24 pt-12">
      <ScrollProgress />
      <a href="/case-studies" className="flex w-fit items-center gap-2 text-sm font-semibold hover:text-accent">← All Case Studies</a>

      <p className="mt-10 inline-block rounded-full border border-line px-4 py-2 font-mono text-xs font-semibold uppercase tracking-[0.2em]">
        Full-stack · {internship ? "Internship" : "Personal project"}
      </p>
      <h1 className="mt-6 break-words font-display text-4xl font-bold leading-[1.05] tracking-tight sm:text-6xl">{meta.title} — Case Study</h1>
      <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted">{meta.summary}</p>
      <p className="mt-8 flex flex-wrap gap-3 text-sm font-semibold">
        {meta.live && <a href={meta.live} target="_blank" rel="noreferrer" className="rounded-full bg-fg px-6 py-3 text-bg">View Live Project ↗</a>}
        {meta.github && <a href={meta.github} target="_blank" rel="noreferrer" className="rounded-full border border-line px-6 py-3 hover:border-accent">Source code ↗</a>}
      </p>

      {meta.image && (
        <div className="mt-12">
          <TiltCard className="rounded-3xl border border-line bg-white" tilt={6}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={meta.image} alt={`${meta.title} illustrative preview`} className="w-full object-cover object-top" />
            {internship && <span className="absolute right-4 top-4 rounded-full bg-neutral-900/85 px-3.5 py-1.5 font-mono text-[11px] font-semibold uppercase tracking-[0.15em] text-white backdrop-blur">Illustrative mockup</span>}
          </TiltCard>
        </div>
      )}
      {internship && (
        <div className="mt-4">
          <TiltCard className="rounded-2xl border border-line bg-surface px-5 py-4 text-sm leading-relaxed text-muted" tilt={5}>
            <strong className="text-fg">Disclaimer:</strong> this is not a real screenshot of the product. {meta.title} was built as a client project during my internship, so the real interface can&rsquo;t be shown. This image is an illustration I designed with sample data to show the kind of features I built.
          </TiltCard>
        </div>
      )}

      <h2 className={h2}>My Role</h2>
      <p className="mt-5 text-lg leading-relaxed text-muted">{meta.role ?? sec["overview"]}</p>

      <h2 className={h2}>Tech Stack</h2>
      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        {groups.map((g) => (
          <TiltCard key={g.title} className={card}>
            <h3 className="font-display text-xl font-semibold">{g.title}</h3>
            <p className="mt-4 flex flex-wrap gap-2">{g.items.map((i) => <span key={i} className={chip}>{i}</span>)}</p>
          </TiltCard>
        ))}
      </div>

      <h2 className={h2}>Problem, Solution &amp; Outcome</h2>
      <div className="mt-6 space-y-4">
        {hasPSO ? (
          [["The Problem", meta.problem], ["The Solution", meta.solution], ["The Outcome", meta.outcome]].filter(([, t]) => t).map(([t, body]) => (
            <TiltCard key={t} className={card}><h3 className="font-display text-lg font-semibold">{t}</h3><p className="mt-3 text-muted">{body}</p></TiltCard>
          ))
        ) : problemText ? (
          <TiltCard className={card}><h3 className="font-display text-lg font-semibold">The Problem &amp; Solution</h3><div className="mt-3 text-muted"><MDXRemote source={problemText} /></div></TiltCard>
        ) : null}
      </div>

      {meta.architecture && (
        <>
          <h2 className={h2}>Architecture</h2>
          <ol className="mt-6 space-y-3">
            {meta.architecture.map((a, i) => (
              <li key={a.name}>
                <TiltCard className={`${row} flex flex-wrap items-baseline gap-x-4`} tilt={6}>
                  <span className="mr-4 font-mono text-sm font-bold">{String(i + 1).padStart(2, "0")}</span>
                  <span className="mr-4 font-semibold">{a.name}</span>
                  <span className="text-muted">{a.desc}</span>
                </TiltCard>
              </li>
            ))}
          </ol>
        </>
      )}

      {built.length > 0 && (
        <>
          <h2 className={h2}>Engineering Work</h2>
          <ul className="mt-6 space-y-3">
            {built.map((b) => (
              <li key={b}><TiltCard className={`${row} text-muted`} tilt={5}><MDXRemote source={b} components={inline} /></TiltCard></li>
            ))}
          </ul>
        </>
      )}

      {closing && (
        <>
          <h2 className={h2}>{closingTitle}</h2>
          <div className="mt-6"><TiltCard className={`${card} text-muted`} tilt={6}><MDXRemote source={closing} /></TiltCard></div>
        </>
      )}

      <h2 className={h2}>More Case Studies</h2>
      <div className="mt-6 grid gap-4 sm:grid-cols-3">
        {more.map((m) => (
          <TiltCard key={m.slug} href={`/projects/${m.slug}`} className="block h-full rounded-3xl border border-line bg-surface p-6">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-muted">
              Full-stack · {m.category === "Client work" ? "Internship" : "Personal"}
            </p>
            <h3 className="mt-3 font-display text-xl font-semibold">{m.title}</h3>
            <p className="mt-2 line-clamp-3 text-sm text-muted">{m.summary}</p>
          </TiltCard>
        ))}
      </div>
    </main>
  );
}