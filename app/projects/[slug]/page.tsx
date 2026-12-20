import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import { getProject, getProjects } from "@/lib/mdx";

export function generateStaticParams() {
  return getProjects().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const p = getProject((await params).slug);
  return p ? { title: `${p.meta.title} | Aditya Kumar Singh`, description: p.meta.summary } : {};
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const p = getProject((await params).slug);
  if (!p) notFound();
  const { meta, content } = p;
  return (
    <main className="mx-auto max-w-3xl px-6 py-16">
      <a href="/case-studies" className="text-sm text-accent hover:underline">← All case studies</a>
      <h1 className="mt-6 font-display text-4xl font-semibold tracking-tight sm:text-5xl">{meta.title}</h1>
      <p className="mt-4 text-lg text-muted">{meta.summary}</p>
      <p className="mt-4 text-sm text-muted">{meta.stack.join(", ")}</p>
      <p className="mt-4 flex gap-5 text-sm font-medium text-accent">
        {meta.live && <a className="hover:underline" href={meta.live}>Live site</a>}
        {meta.github && <a className="hover:underline" href={meta.github}>Source code</a>}
      </p>
      <article className="prose mt-10 max-w-none dark:prose-invert prose-headings:font-display prose-headings:font-medium prose-a:text-accent">
        <MDXRemote source={content} />
      </article>
    </main>
  );
}
