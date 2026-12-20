"use client";
import { useState } from "react";
import ThemeToggle from "@/components/ThemeToggle";

const links = [
  { href: "/#work", label: "Projects" },
  { href: "/case-studies", label: "Case studies" },
  { href: "/internship", label: "Internship work" },
  { href: "/#experience", label: "Experience" },
  { href: "/#about", label: "About" },
  { href: "/#skills", label: "Skills" },
  { href: "/#education", label: "Education" },
  { href: "/#contact", label: "Contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-50 px-3 pt-3 sm:px-6 sm:pt-4">
      <nav className="relative mx-auto flex h-14 max-w-6xl items-center justify-between rounded-full border border-neutral-200 bg-white/95 text-neutral-900 dark:border-white/40 dark:bg-transparent dark:bg-gradient-to-b dark:from-neutral-100/95 dark:via-neutral-300/90 dark:to-neutral-400/85 dark:shadow-[0_8px_30px_rgba(0,0,0,0.5)] pl-3 pr-2 shadow-[0_8px_30px_rgba(0,0,0,0.12)] backdrop-blur-xl sm:h-16 sm:pl-4">
        <a href="/" className="flex items-center gap-2.5">
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-neutral-100 font-mono text-sm font-semibold text-neutral-900 shadow-sm">&lt;/&gt;</span>
          <span className="font-display text-lg font-medium sm:text-xl">
            Aditya.
          </span>
        </a>

        <ul className="hidden items-center gap-6 text-sm text-neutral-800 xl:flex">
          {links.map((l) => (
            <li key={l.href}>
              <a href={l.href} className="inline-block transition duration-200 hover:-translate-y-1 hover:font-medium hover:text-neutral-950">{l.label}</a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <a href="/#contact" className="hidden rounded-full bg-neutral-900 px-5 py-2.5 text-sm font-semibold text-white transition duration-200 hover:-translate-y-0.5 hover:shadow-lg sm:inline-block">
            Let&rsquo;s Work
          </a>
          <ThemeToggle />
          <button
            type="button"
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen(!open)}
            className="h-9 rounded-full border border-neutral-200 bg-neutral-100 px-4 text-sm text-neutral-900 transition hover:-translate-y-0.5 xl:hidden"
          >
            {open ? "Close" : "Menu"}
          </button>
        </div>

        {open && (
          <div id="mobile-menu" className="absolute inset-x-0 top-[calc(100%+0.5rem)] max-h-[75vh] overflow-y-auto rounded-3xl border border-neutral-200 bg-white p-3 text-neutral-900 shadow-xl backdrop-blur-xl xl:hidden">
            <ul>
              {links.map((l) => (
                <li key={l.href}>
                  <a href={l.href} onClick={() => setOpen(false)} className="block rounded-xl px-4 py-3 hover:bg-neutral-100">{l.label}</a>
                </li>
              ))}
              <li className="p-2 sm:hidden">
                <a href="/#contact" onClick={() => setOpen(false)} className="block rounded-full bg-neutral-900 py-3 text-center text-sm font-semibold text-white">Let&rsquo;s Work</a>
              </li>
            </ul>
          </div>
        )}
      </nav>
    </header>
  );
}