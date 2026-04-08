import type { Metadata } from "next";
import { Geist } from "next/font/google";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import SmokeyCursor from "@/components/SmokeyCursor";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Portfolio — Showcase",
  description:
    "Minimalistisch dark mode portfolio: projecten, over mij en contact.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="nl"
      className={`${geistSans.variable} dark h-full scroll-smooth antialiased`}
    >
      <body className="relative min-h-full flex flex-col bg-zinc-950 font-sans text-zinc-100">
        <Header />
        <div className="relative z-10 flex min-h-0 flex-1 flex-col">
          {children}
          <Footer />
        </div>
        <SmokeyCursor />
      </body>
    </html>
  );
}
