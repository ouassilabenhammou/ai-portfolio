"use client";

import { useCallback, useState } from "react";

import { ProjectCard } from "@/components/ProjectCard";
import { projects } from "@/lib/content";

export function Projects() {
  const [cursor, setCursor] = useState<{ x: number; y: number } | null>(null);

  const onPointerMove = useCallback((e: React.PointerEvent<HTMLDivElement>) => {
    const el = e.currentTarget;
    const r = el.getBoundingClientRect();
    setCursor({
      x: e.clientX - r.left,
      y: e.clientY - r.top,
    });
  }, []);

  const onPointerLeave = useCallback(() => {
    setCursor(null);
  }, []);

  return (
    <section
      id="projecten"
      className="scroll-mt-24 px-6 py-28 sm:px-8 sm:py-32"
      aria-labelledby="projects-heading"
    >
      <div className="mx-auto max-w-6xl">
        <h2
          id="projects-heading"
          className="mb-4 text-xs font-medium uppercase tracking-[0.2em] text-zinc-500"
        >
          Projecten
        </h2>
        <p className="mb-12 max-w-2xl text-zinc-400">
          Een selectie van recent werk. Klik op een project voor meer details.
        </p>

        <div
          className="relative md:cursor-none"
          onPointerMove={onPointerMove}
          onPointerLeave={onPointerLeave}
        >
          <ul className="grid w-full grid-cols-2 gap-4 sm:gap-5 md:gap-6">
            {projects.map((project) => (
              <li key={project.slug}>
                <ProjectCard project={project} />
              </li>
            ))}
          </ul>

          {cursor && (
            <span
              className="pointer-events-none absolute z-50 hidden h-17 w-17 items-center justify-center rounded-full border border-white/15 bg-zinc-950/95 text-center text-[11px] font-medium tracking-wide text-zinc-100 shadow-lg backdrop-blur-sm md:flex"
              style={{
                left: cursor.x,
                top: cursor.y,
                transform: "translate(-50%, -50%)",
              }}
            >
              Bekijk
            </span>
          )}
        </div>
      </div>
    </section>
  );
}
