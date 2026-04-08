import Link from "next/link";
import { Logo } from "@/components/Logo";
import { site } from "@/lib/content";
import { mainNav } from "@/lib/nav";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="px-6 py-12 sm:px-8">
      <div className="mx-auto flex max-w-6xl flex-col gap-10">
        <div className="flex flex-col gap-8 sm:flex-row sm:items-start sm:justify-between">
          <div className="flex flex-col gap-4">
            <Logo size="footer" />
            <p className="max-w-xs text-sm text-zinc-600">
              © {year} {site.name}. Alle rechten voorbehouden.
            </p>
          </div>
          <nav className="flex flex-col gap-4 sm:items-end" aria-label="Footer">
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-zinc-600">
              Navigatie
            </p>
            <ul className="flex flex-col gap-2 sm:items-end">
              {mainNav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-zinc-400 transition hover:text-zinc-100"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <div className="flex flex-col gap-4 sm:items-end">
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-zinc-600">
              Social
            </p>
            <ul className="flex flex-col gap-2 sm:items-end">
              <li>
                <a
                  href={site.social.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-zinc-400 transition hover:text-zinc-100"
                >
                  GitHub
                </a>
              </li>
              <li>
                <a
                  href={site.social.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-zinc-400 transition hover:text-zinc-100"
                >
                  LinkedIn
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="flex justify-end pt-4">
          <a
            href="#"
            className="text-sm text-zinc-500 transition hover:text-zinc-400"
          >
            Terug naar boven
          </a>
        </div>
      </div>
    </footer>
  );
}
