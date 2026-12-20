"use client";
import { useState } from "react";
import Reveal from "@/components/Reveal";
import TiltCard from "@/components/TiltCard";
import { profile } from "@/lib/data";

const svg = { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.8, strokeLinecap: "round" as const, strokeLinejoin: "round" as const, "aria-hidden": true };
const Mail = ({ className = "h-4 w-4" }: { className?: string }) => (
  <svg {...svg} className={className}><rect x="3" y="5" width="18" height="14" rx="2.5" /><path d="m4 7.5 8 6 8-6" /></svg>
);
const Send = () => (
  <svg {...svg} className="h-5 w-5"><path d="M21 3 10.5 13.5M21 3l-6.5 18-4-7.5L3 9.5 21 3Z" /></svg>
);

const field =
  "w-full rounded-2xl border border-transparent bg-bg px-5 py-4 text-base outline-none transition-colors placeholder:text-muted focus:border-fg/60";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm((f) => ({ ...f, [k]: e.target.value }));

  // No backend: opens a pre-filled Gmail compose window addressed to you.
  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const body = `${form.message}\n\n— ${form.name} (${form.email})`;
    const url =
      "https://mail.google.com/mail/?view=cm&fs=1&to=" + encodeURIComponent(profile.email) +
      "&su=" + encodeURIComponent(form.subject || `Message from ${form.name}`) +
      "&body=" + encodeURIComponent(body);
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <section id="contact" className="mx-auto max-w-5xl px-6 pb-24 sm:pb-32">
      <Reveal className="text-center">
        <p className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-5 py-2.5 font-mono text-xs font-semibold uppercase tracking-[0.2em]">
          <Mail />
          Get in touch
        </p>
        <h2 className="mt-8 font-display text-4xl font-bold tracking-tight sm:text-6xl">Let&rsquo;s Work Together</h2>
        <p className="mx-auto mt-6 max-w-2xl text-lg text-muted sm:text-xl">
          Ready to bring your ideas to life? Let&rsquo;s discuss your project and create something outstanding together.
        </p>
      </Reveal>

      <div className="mt-14 grid items-start gap-5 lg:grid-cols-[1fr_2.1fr]">
        <Reveal>
          <TiltCard className="rounded-3xl border border-line border-l-[6px] border-l-fg bg-surface p-7 hover:border-l-fg sm:p-9" tilt={12}>
            <h3 className="font-display text-2xl font-bold tracking-tight">Contact Info</h3>
            <p className="mt-5 leading-relaxed text-muted">Fill out the form and I will get back to you soon.</p>
            <a href={`mailto:${profile.email}`} className="mt-6 flex items-center gap-4 font-semibold">
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl border border-line bg-bg"><Mail className="h-5 w-5" /></span>
              <span className="break-all text-sm sm:text-base">{profile.email}</span>
            </a>
          </TiltCard>
        </Reveal>

        <Reveal delay={0.08}>
          <TiltCard className="rounded-3xl border border-line bg-surface p-6 sm:p-9" tilt={6} move={6} scale={1.015}>
          <form onSubmit={onSubmit}>
            <div className="grid gap-4 sm:grid-cols-2">
              <input required value={form.name} onChange={set("name")} placeholder="Your Name" className={field} />
              <input required type="email" value={form.email} onChange={set("email")} placeholder="Email Address" className={field} />
            </div>
            <input required value={form.subject} onChange={set("subject")} placeholder="Subject" className={`${field} mt-4`} />
            <textarea required value={form.message} onChange={set("message")} placeholder="Your Message" rows={6} className={`${field} mt-4 resize-none`} />
            <button
              type="submit"
              className="mt-6 flex w-full items-center justify-center gap-3 rounded-full py-4 text-lg font-bold text-bg transition-transform hover:scale-[1.01] active:scale-[0.99]"
              style={{ background: "linear-gradient(90deg, var(--text) 55%, color-mix(in srgb, var(--text) 45%, var(--bg)))" }}
            >
              Send Message <Send />
            </button>
            <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-line pt-6 text-sm font-semibold">
              <a href={profile.github} target="_blank" rel="noreferrer" className="rounded-lg border border-line px-4 py-2 hover:border-fg">GitHub</a>
              <a href={profile.linkedin} target="_blank" rel="noreferrer" className="rounded-lg border border-line px-4 py-2 hover:border-fg">LinkedIn</a>
            </div>
          </form>
          </TiltCard>
        </Reveal>
      </div>
    </section>
  );
}