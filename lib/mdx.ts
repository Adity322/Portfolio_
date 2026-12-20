import fs from "fs";
import path from "path";
import matter from "gray-matter";

const dir = path.join(process.cwd(), "content/projects");

export type Project = {
  slug: string; title: string; summary: string; stack: string[];
  live?: string; github?: string; image?: string; category?: string; order: number;
  role?: string; problem?: string; solution?: string; outcome?: string;
  stackGroups?: { title: string; items: string[] }[];
  architecture?: { name: string; desc: string }[];
};

export function getProjects(): Project[] {
  return fs.readdirSync(dir).filter((f) => f.endsWith(".mdx")).map((f) => {
    const { data } = matter(fs.readFileSync(path.join(dir, f), "utf8"));
    return { slug: f.replace(/\.mdx$/, ""), ...(data as Omit<Project, "slug">) };
  }).sort((a, b) => a.order - b.order);
}

export function getProject(slug: string) {
  const file = path.join(dir, `${slug}.mdx`);
  if (!fs.existsSync(file)) return null;
  const { data, content } = matter(fs.readFileSync(file, "utf8"));
  return { meta: { slug, ...(data as Omit<Project, "slug">) } as Project, content };
}
