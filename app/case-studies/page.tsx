import CaseStudies from "@/components/CaseStudies";
import { getProjects } from "@/lib/mdx";

export const metadata = {
  title: "Case studies | Aditya Kumar Singh",
  description: "Internship and personal projects, from the problem to what shipped.",
};

export default function CaseStudiesPage() {
  return (
    <main>
      <div className="mx-auto max-w-6xl px-6 pt-10">
        <a href="/" className="text-sm text-accent hover:underline">Back to home</a>
      </div>
      <CaseStudies projects={getProjects()} standalone />
    </main>
  );
}
