import Image from "next/image";
import Link from "next/link";
import { site } from "@/lib/content";

type LogoProps = {
  className?: string;
  /** Kleinere variant in footer */
  size?: "header" | "footer";
};

export function Logo({ className = "", size = "header" }: LogoProps) {
  const heightClass = size === "header" ? "h-7 sm:h-8" : "h-6 sm:h-7";

  return (
    <Link href="/" className={`inline-block shrink-0 ${className}`}>
      <Image
        src="/naam-logo.svg"
        alt={site.name}
        width={548}
        height={132}
        className={`w-auto ${heightClass}`}
        priority={size === "header"}
      />
    </Link>
  );
}
