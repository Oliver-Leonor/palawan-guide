import type { Metadata } from "next";
import NavLinks from "@/components/layout/nav-links";
import Image from "next/image";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: "Puerto Princesa Guide",
  description: "Minimal tropical guide to spots and food in Puerto Princesa",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-zinc-50 text-zinc-900 antialiased dark:bg-black dark:text-zinc-100">
        {/* Global Navbar */}
        <header className="sticky top-0 z-50 border-b border-zinc-200 bg-white/80 backdrop-blur dark:border-zinc-800 dark:bg-black/80">
          <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
            {/* Home logo */}
            <Link
              href="/"
              className="group inline-flex items-center gap-3 rounded-full border border-zinc-200 bg-white px-3 py-2 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md dark:border-zinc-800 dark:bg-zinc-950"
            >
              {/* Logo */}
              <div className="relative h-8 w-12">
                <Image
                  src="/images/logo.jpg"
                  alt="Puerto Princesa Guide logo"
                  fill
                  priority
                  className="object-contain"
                />
              </div>

              {/* Text (kept subtle) */}
              <span className="hidden sm:block text-sm font-medium tracking-tight text-zinc-800 dark:text-zinc-100">
                Puerto Princesa Guide
              </span>
            </Link>

            {/* Nav links */}
            <NavLinks />
          </nav>
        </header>

        {/* Page content */}
        <main>{children}</main>
      </body>
    </html>
  );
}
