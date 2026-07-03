import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Board of Directors | Shanthi Sena",
  description:
    "The Shanthi Sena Board is made up of distinguished Sri Lankan university lecturers, lawyers, accountants, and counsellors.",
};

const BOARD_GROUPS = [
  {
    title: "University Lecturers",
    body: "Academics who bring research and pedagogy on conflict resolution, sociology, and peace studies to the Board's strategy.",
  },
  {
    title: "Lawyers",
    body: "Legal professionals who guide the organisation's governance and protect the integrity of its programmes.",
  },
  {
    title: "Accountants",
    body: "Financial experts who oversee stewardship of donations and resources entrusted to the movement.",
  },
  {
    title: "Counsellors",
    body: "Mental health professionals who support the emotional wellbeing components of our youth programmes.",
  },
];

export default function BoardPage() {
  return (
    <>
      <section className="bg-maroon text-cream">
        <div className="mx-auto max-w-6xl px-5 py-16 lg:py-20">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-orange-soft">
            Board of Directors
          </p>
          <h1 className="mt-4 max-w-2xl font-display text-4xl font-semibold leading-tight sm:text-5xl">
            Governed by experience, guided by purpose
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-cream/90">
            The Shanthi Sena Board is made up of distinguished Sri Lankan
            university lecturers, lawyers, accountants, and counsellors —
            supporting a full-time Director, six permanent staff, and 34
            District Volunteer Coordinators.
          </p>
        </div>
        <div className="thread-divider" aria-hidden />
      </section>

      <section className="mx-auto max-w-6xl px-5 py-16 lg:py-20">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
          {BOARD_GROUPS.map((group) => (
            <div
              key={group.title}
              className="rounded-2xl border border-maroon/15 bg-white/70 p-6"
            >
              <h2 className="font-display text-lg font-semibold text-maroon">
                {group.title}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-charcoal/75">
                {group.body}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-10 rounded-2xl border border-green/20 bg-green/5 p-6 text-center text-sm text-charcoal/75">
          Individual board member names and photos can be added here once
          provided.
        </div>
      </section>
    </>
  );
}
