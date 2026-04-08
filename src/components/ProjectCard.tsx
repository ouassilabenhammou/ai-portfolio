import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/lib/content";

function ArrowInIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden
    >
      <path
        d="M7 17L17 7M17 7h-4M17 7v4"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

type ProjectCardProps = { project: Project };

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <Link
      href={`/projecten/${project.slug}`}
      aria-label={`Bekijk ${project.title}`}
      className="group relative block aspect-square w-full cursor-pointer overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-900 transition hover:border-zinc-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-zinc-500 focus-visible:ring-offset-2 focus-visible:ring-offset-zinc-950 md:cursor-none"
    >
      <Image
        src={project.image}
        alt=""
        fill
        className="object-cover transition duration-700 ease-out will-change-transform group-hover:scale-[1.06]"
        sizes="(max-width: 640px) 45vw, (max-width: 1024px) 25vw, 240px"
      />
      <div
        className="absolute inset-0 bg-zinc-950/0 transition duration-500 group-hover:bg-zinc-950/35"
        aria-hidden
      />

      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-zinc-950/90 via-zinc-950/40 to-transparent px-4 pb-4 pt-14"
        aria-hidden
      >
        <p className="translate-y-2 text-left text-base font-medium tracking-tight text-white opacity-0 transition duration-500 ease-out group-hover:translate-y-0 group-hover:opacity-100 sm:text-lg">
          {project.title}
        </p>
      </div>

      <div
        className="pointer-events-none absolute top-4 right-4 flex h-11 w-11 translate-x-14 items-center justify-center rounded-full border border-white/10 bg-zinc-950/80 text-zinc-100 opacity-0 shadow-lg backdrop-blur-md transition duration-500 ease-out group-hover:translate-x-0 group-hover:opacity-100"
        aria-hidden
      >
        <ArrowInIcon className="h-5 w-5" />
      </div>
    </Link>
  );
}
