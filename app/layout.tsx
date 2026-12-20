import type { Metadata } from "next";
import { Space_Grotesk, Inter, JetBrains_Mono } from "next/font/google";
import Navbar from "@/components/Navbar";
import "./globals.css";

const display = Space_Grotesk({ subsets: ["latin"], variable: "--font-display" });
const body = Inter({ subsets: ["latin"], variable: "--font-body" });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-mono" });

export const metadata: Metadata = {
  title: "Aditya Kumar Singh | Full-stack developer",
  description: "Portfolio of Aditya Kumar Singh: Next.js, TypeScript, Node.js and PostgreSQL projects and internship work.",
  openGraph: { title: "Aditya Kumar Singh | Full-stack developer", description: "Projects and internship work in Next.js, TypeScript and Node.js.", type: "website" },
};

const themeScript = `try{if(localStorage.getItem("theme")==="dark")document.documentElement.classList.add("dark")}catch(e){}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning className={`${display.variable} ${body.variable} ${mono.variable}`}>
      <head><script dangerouslySetInnerHTML={{ __html: themeScript }} /></head>
      <body className="font-sans text-base leading-relaxed antialiased">
        <Navbar />
        {children}
        <footer className="mx-auto max-w-5xl px-6 py-8 text-sm text-muted">© {new Date().getFullYear()} Aditya Kumar Singh</footer>
      </body>
    </html>
  );
}