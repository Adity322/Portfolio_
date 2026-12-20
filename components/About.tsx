import Reveal from "@/components/Reveal";
import TiltCard from "@/components/TiltCard";
import { profile } from "@/lib/data";

const focus = [
  "Full-stack web applications with Next.js, TypeScript & Node.js",
  "Backend design with Prisma, PostgreSQL, JWT auth and role-based access",
  "Real-time systems with Socket.IO and collaborative canvases",
  "Deployment through GitHub CI/CD on Vercel and Render",
];
const facts = ["India", "Open to relocating", "Remote"];

const Check = () => (
  <svg viewBox="0 0 24 24" className="mt-0.5 h-5 w-5 shrink-0" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <circle cx="12" cy="12" r="9" /><path d="m8 12.5 2.8 2.8L16 9.5" />
  </svg>
);

export default function About() {
  return (
    <section id="about" className="mx-auto max-w-6xl px-6 py-20 sm:py-28">
      <Reveal className="text-center">
        <p className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-5 py-2.5 font-mono text-xs font-semibold uppercase tracking-[0.2em]">
          <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true"><circle cx="12" cy="8" r="4" /><path d="M4 20c1.5-4 4.5-6 8-6s6.5 2 8 6" /></svg>
          About me
        </p>
        <h2 className="mt-8 font-display text-4xl font-bold tracking-tight sm:text-6xl">Full-stack developer, product-minded.</h2>
      </Reveal>

      <div className="mt-14 grid gap-10 lg:grid-cols-[1.35fr_1fr] lg:gap-14">
        <Reveal>
          <p className="text-lg leading-relaxed sm:text-xl">{profile.intro}</p>
          <p className="mt-6 text-lg leading-relaxed text-muted sm:text-xl">
            During my internship I built the backend of a B2B wholesale platform, a real-time team chat and a collaborative mind map. I&rsquo;m looking for internship and entry-level software engineering roles.
          </p>
        </Reveal>

        <Reveal delay={0.1}>
          <TiltCard className="rounded-3xl border border-line bg-surface p-7 sm:p-8" tilt={12}>
            <h3 className="flex items-center gap-3 font-display text-xl font-semibold"><span className="h-3 w-3 rounded-full bg-fg" />What I focus on</h3>
            <ul className="mt-6 space-y-4">
              {focus.map((f) => (
                <li key={f} className="flex gap-3 text-muted"><Check /><span>{f}</span></li>
              ))}
            </ul>
            <div className="mt-7 flex flex-wrap gap-2 border-t border-line pt-6">
              {facts.map((f) => (
                <span key={f} className="rounded-md border border-line bg-bg px-3.5 py-2 text-sm font-medium">{f}</span>
              ))}
            </div>
          </TiltCard>
        </Reveal>
      </div>
    </section>
  );
}