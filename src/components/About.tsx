import { about } from "@/lib/content";

export function About() {
  return (
    <section
      id="over-mij"
      className="scroll-mt-24 px-6 py-24 text-center sm:px-8"
      aria-labelledby="about-heading"
    >
      <div className="mx-auto max-w-3xl">
        <h2
          id="about-heading"
          className="mb-12 text-xs font-medium uppercase tracking-[0.2em] text-zinc-500"
        >
          Over mij
        </h2>
        <div className="space-y-6 text-base leading-relaxed text-zinc-400">
          {about.paragraphs.map((paragraph, i) => (
            <p key={i}>{paragraph}</p>
          ))}
        </div>
      </div>
    </section>
  );
}
