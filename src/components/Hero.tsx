import { site } from "@/lib/content";

export function Hero() {
  return (
    <section
      className="flex min-h-[85vh] flex-col justify-center px-6 pt-24 pb-16 text-center sm:px-8"
      aria-labelledby="hero-heading"
    >
      <div className="mx-auto w-full max-w-4xl">
        <h1
          id="hero-heading"
          className="text-4xl font-medium tracking-tight text-zinc-50 sm:text-5xl sm:leading-[1.1] md:text-6xl"
        >
          {site.heroTitle}
        </h1>
        <p className="mx-auto mt-8 max-w-xl text-lg leading-relaxed text-zinc-400">
          {site.heroSubtitle}
        </p>
        <div className="mt-12 flex justify-center">
          <a
            href="#projecten"
            className="inline-flex items-center justify-center rounded-full border border-zinc-700 bg-zinc-100 px-6 py-2.5 text-sm font-medium text-zinc-950 transition hover:bg-white"
          >
            Bekijk werk
          </a>
        </div>
      </div>
    </section>
  );
}
