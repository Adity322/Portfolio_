import About from "@/components/About";
import Education from "@/components/Education";
import Contact from "@/components/Contact";
import Experience from "@/components/Experience";
import Hero from "@/components/Hero";
import InternshipShowcase from "@/components/InternshipShowcase";
import LaptopShowcase from "@/components/LaptopShowcase";
import Process from "@/components/Process";
import Skills from "@/components/Skills";
import { getProjects } from "@/lib/mdx";

export default function Home() {
  const projects = getProjects().filter((p) => p.category !== "Client work");
  return (
    <main>
      <Hero projectCount={getProjects().length} />
      <LaptopShowcase projects={projects} />
      <Experience />
      <InternshipShowcase projects={getProjects().filter((p) => p.category === "Client work")} />
      <About />

      <Skills />
      <Process />
      <Education />

      <Contact />
    </main>
  );
}