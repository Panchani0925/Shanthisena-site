import Link from "next/link";

const FOOTER_LINKS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/news", label: "News" },
  { href: "/activities", label: "Activities" },
  { href: "/donate", label: "Donate" },
  { href: "/board", label: "Board of Directors" },
  { href: "/contact", label: "Contact Us" },
];

export default function Footer() {
  return (
    <footer className="bg-charcoal text-cream">
      <div className="thread-divider" aria-hidden />
      <div className="mx-auto max-w-6xl px-5 py-12">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
          <div>
            <p className="font-display text-xl font-semibold">Shanthi Sena</p>
            <p className="mt-1 text-xs uppercase tracking-[0.2em] text-orange-soft">
              Sarvodaya Peace Brigade
            </p>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-cream/80">
              A countrywide youth force of over 100,000 members dedicated to
              peace building, inter-ethnic and inter-religious cooperation,
              and community development across Sri Lanka.
            </p>
          </div>

          <div>
            <p className="font-display text-sm font-semibold uppercase tracking-wide text-orange-soft">
              Quick Links
            </p>
            <ul className="mt-4 space-y-2 text-sm text-cream/80">
              {FOOTER_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="focus-ring rounded transition-colors hover:text-orange-soft"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="font-display text-sm font-semibold uppercase tracking-wide text-orange-soft">
              Get In Touch
            </p>
            <ul className="mt-4 space-y-2 text-sm text-cream/80">
              <li>Colombo, Sri Lanka</li>
              <li>
                <a
                  href="mailto:rasika@sarvodaya.org"
                  className="focus-ring rounded transition-colors hover:text-orange-soft"
                >
                  rasika@sarvodaya.org
                </a>
              </li>
              <li>
                <a
                  href="https://youtube.com/@shanthi1749?si=WB_hQWbhiJvSZr8R"
                  className="focus-ring rounded transition-colors hover:text-orange-soft"
                  target="_blank"
                  rel="noreferrer"
                >
                  Watch on YouTube
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-cream/15 pt-6 text-xs text-cream/60 sm:flex-row sm:items-center sm:justify-between">
          <p>&copy; {new Date().getFullYear()} Shanthi Sena Movement. All rights reserved.</p>
          <p>#shanthisena #youthforpeace</p>
        </div>
      </div>
    </footer>
  );
}
