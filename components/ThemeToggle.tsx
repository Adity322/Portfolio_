"use client";
export default function ThemeToggle() {
  const toggle = () => {
    const dark = document.documentElement.classList.toggle("dark");
    try { localStorage.setItem("theme", dark ? "dark" : "light"); } catch {}
  };
  return (
    <button onClick={toggle} aria-label="Toggle light or dark theme"
      className="grid h-10 w-10 place-items-center rounded-full bg-neutral-100 text-base text-neutral-900 shadow-sm transition duration-200 hover:-translate-y-0.5 hover:shadow-md">◐</button>
  );
}