import type { Metadata } from "next";
import { Fraunces, Inter, JetBrains_Mono } from "next/font/google";
import ThemeToggle from "@/components/ThemeToggle";
import "./globals.css";

const display = Fraunces({ subsets: ["latin"], style: ["normal", "italic"], variable: "--font-display" });
const body = Inter({ subsets: ["latin"], variable: "--font-body" });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-mono" });

export const metadata: Metadata = {
  title: "Aditya Kumar Singh | Full-stack developer",
  description: "Portfolio of Aditya Kumar Singh: Next.js, TypeScript, Node.js and PostgreSQL projects and internship work.",
  openGraph: { title: "Aditya Kumar Singh | Full-stack developer", description: "Projects and internship work in Next.js, TypeScript and Node.js.", type: "website" },
};

const themeScript = `try{var t=localStorage.getItem("theme");if(t==="dark"||(!t&&matchMedia("(prefers-color-scheme: dark)").matches))document.documentElement.classList.add("dark")}catch(e){}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning className={`${display.variable} ${body.variable} ${mono.variable}`}>
      <head><script dangerouslySetInnerHTML={{ __html: themeScript }} /></head>
      <body className="font-sans text-base leading-relaxed antialiased">
        <header className="sticky top-0 z-20 border-b border-line bg-bg/80 backdrop-blur-md">
          <nav className="mx-auto flex h-16 max-w-5xl items-center justify-between px-6">
            <a href="/" className="font-display text-2xl font-medium">Aditya Kumar Singh<span className="text-accent">.</span></a>
            <div className="flex items-center gap-6 text-sm text-muted">
              <a className="hidden hover:text-fg sm:inline" href="/#work">Projects</a>
              <a className="hover:text-fg" href="/internship">Internship work</a>
              <a className="hidden hover:text-fg sm:inline" href="/#experience">Experience</a>
              <a className="hidden hover:text-fg sm:inline" href="/#skills">Skills</a>
              <a className="hover:text-fg" href="/#contact">Contact</a>
              <ThemeToggle />
            </div>
          </nav>
        </header>
        {children}
        <footer className="mx-auto max-w-5xl px-6 py-8 text-sm text-muted">© {new Date().getFullYear()} Aditya Kumar Singh</footer>
      </body>
    </html>
  );
}
