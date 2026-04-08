import { site } from "@/lib/content";

export function Contact() {
  return (
    <section
      id="contact"
      className="scroll-mt-24 px-6 py-24 sm:px-8"
      aria-labelledby="contact-heading"
    >
      <div className="mx-auto max-w-6xl">
        <h2
          id="contact-heading"
          className="mb-4 text-xs font-medium uppercase tracking-[0.2em] text-zinc-500"
        >
          Contact
        </h2>
        <p className="mb-3 max-w-2xl text-2xl font-medium tracking-tight text-zinc-50 sm:text-3xl">
          Laten we samenwerken
        </p>
        <p className="mb-10 max-w-xl text-lg leading-relaxed text-zinc-400">
          Heb je een project, een vraag of een idee? Stuur gerust een bericht ik
          reageer zo snel ik kan.
        </p>
        <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:gap-12">
          <a
            href={`mailto:${site.email}`}
            className="text-xl font-medium text-zinc-100 underline decoration-zinc-700 underline-offset-4 transition hover:decoration-zinc-400"
          >
            {site.email}
          </a>
          <div className="flex gap-6 text-sm">
            <a
              href={site.social.github}
              target="_blank"
              rel="noopener noreferrer"
              className="text-zinc-500 transition hover:text-zinc-300"
            >
              GitHub
            </a>
            <a
              href={site.social.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="text-zinc-500 transition hover:text-zinc-300"
            >
              LinkedIn
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
