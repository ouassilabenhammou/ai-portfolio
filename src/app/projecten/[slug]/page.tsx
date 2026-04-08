import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getProjectBySlug, projects } from "@/lib/content";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return { title: "Project niet gevonden" };
  return {
    title: `${project.title} — Portfolio`,
    description: project.description,
  };
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  return (
    <main className="flex-1 px-6 pb-24 pt-24 sm:px-8">
      <article className="mx-auto max-w-3xl">
        <p className="mb-8">
          <Link
            href="/#projecten"
            className="text-sm text-zinc-500 transition hover:text-zinc-300"
          >
            ← Terug naar projecten
          </Link>
        </p>
        <div className="relative mb-10 aspect-[16/10] w-full overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-900">
          <Image
            src={project.image}
            alt=""
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 672px"
            priority
          />
        </div>
        <header className="mb-10">
          <h1 className="text-3xl font-medium tracking-tight text-zinc-50 sm:text-4xl">
            {project.title}
          </h1>
          <p className="mt-4 text-lg leading-relaxed text-zinc-400">
            {project.description}
          </p>
          <ul className="mt-6 flex flex-wrap gap-2">
            {project.tags.map((tag) => (
              <li
                key={tag}
                className="rounded-full border border-zinc-800 px-2.5 py-0.5 text-xs text-zinc-500"
              >
                {tag}
              </li>
            ))}
          </ul>
        </header>
        <div className="space-y-6 text-base leading-relaxed text-zinc-400">
          {project.content.map((paragraph, i) => (
            <p key={i}>{paragraph}</p>
          ))}
        </div>
      </article>
    </main>
  );
}
