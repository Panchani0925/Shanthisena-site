"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/news", label: "News" },
  { href: "/activities", label: "Activities" },
  { href: "/board", label: "Board of Directors" },
  { href: "/contact", label: "Contact Us" },
];

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50">
      <div className="bg-white text-charcoal" style={{borderBottom: "1px solid #e5e0d8"}}>
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
          <Link
            href="/"
            className="focus-ring rounded"
            onClick={() => setOpen(false)}
          >
            <Image
              src="/logo.png"
              alt="Sarvodaya Shanthi Sena Sansadaya"
              width={220}
              height={60}
              className="h-14 w-auto object-contain"
              priority
            />
          </Link>

          <nav className="hidden lg:block" aria-label="Primary">
            <ul className="flex items-center gap-1 text-sm font-medium">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="focus-ring rounded px-3 py-2 transition-colors hover:bg-cream-deep"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <Link
            href="/donate"
            className="focus-ring hidden rounded-full bg-orange px-5 py-2 text-sm font-semibold text-charcoal transition-colors hover:bg-orange-soft lg:inline-block"
          >
            Donate
          </Link>

          <button
            type="button"
            className="focus-ring inline-flex items-center justify-center rounded p-2 lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            <svg width="26" height="26" viewBox="0 0 24 24" fill="none" aria-hidden>
              {open ? (
                <path
                  d="M6 6L18 18M18 6L6 18"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              ) : (
                <path
                  d="M3 6H21M3 12H21M3 18H21"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              )}
            </svg>
          </button>
        </div>

        {open && (
          <nav id="mobile-menu" aria-label="Primary mobile" className="lg:hidden">
            <ul className="flex flex-col gap-1 px-5 pb-5 text-sm font-medium">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="focus-ring block rounded px-3 py-2 hover:bg-cream-deep"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
              <li className="pt-2">
                <Link
                  href="/donate"
                  onClick={() => setOpen(false)}
                  className="focus-ring inline-block rounded-full bg-orange px-5 py-2 text-charcoal"
                >
                  Donate
                </Link>
              </li>
            </ul>
          </nav>
        )}
      </div>
      <div className="thread-divider" aria-hidden />
    </header>
  );
}
