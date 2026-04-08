import Link from "next/link";
import { Logo } from "@/components/Logo";
import { mainNav } from "@/lib/nav";

export function Header() {
  return (
    <header className="fixed top-0 z-50 w-full bg-zinc-950/80 backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-4 px-6 sm:h-16">
        <Logo />
        <nav
          className="flex flex-wrap items-center justify-end gap-x-4 gap-y-1 sm:gap-x-8"
          aria-label="Hoofdnavigatie"
        >
          {mainNav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm text-zinc-400 transition hover:text-zinc-100"
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
