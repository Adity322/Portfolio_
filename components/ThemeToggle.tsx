"use client";
export default function ThemeToggle() {
  const toggle = () => {
    const dark = document.documentElement.classList.toggle("dark");
    try { localStorage.setItem("theme", dark ? "dark" : "light"); } catch {}
  };
  return (
    <button onClick={toggle} aria-label="Toggle light or dark theme"
      className="h-9 w-9 rounded-full border border-line bg-surface text-base transition hover:-translate-y-0.5">◐</button>
  );
}
