import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Us | Shanthi Sena",
  description:
    "Learn about the Sarvodaya Shanthi Sena Sandasaya — its mission, methods, and the team behind it.",
};

const PROGRAMMES = [
  "Amity Camps",
  "Peace Dialogues",
  "District-to-district youth exchange programmes",
  "Peace Education",
  "Meditation",
  "Youth Leader Programmes on conflict resolution",
  "Pen Pal programmes",
];

const TEAM = [
  {
    role: "Director",
    body: "A full-time Director leads the organisation's day-to-day work and national strategy.",
  },
  {
    role: "Permanent Staff",
    body: "Six permanent staff members coordinate programmes, partnerships, and operations.",
  },
  {
    role: "District Volunteer Coordinators",
    body: "34 coordinators connect national programmes to local communities across Sri Lanka.",
  },
  {
    role: "Shanthi Sena Board",
    body: "Made up of distinguished Sri Lankan university lecturers, lawyers, accountants, and counsellors.",
  },
];

export default function AboutPage() {
  return (
    <>
      <section className="bg-maroon text-cream">
        <div className="mx-auto max-w-6xl px-5 py-16 lg:py-20">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-orange-soft">
            About Us
          </p>
          <h1 className="mt-4 max-w-2xl font-display text-4xl font-semibold leading-tight sm:text-5xl">
            A nationwide peace brigade, built by youth
          </h1>
        </div>
        <div className="thread-divider" aria-hidden />
      </section>

      <section className="mx-auto max-w-4xl px-5 py-16 lg:py-20">
        <p className="text-lg leading-relaxed text-charcoal/85">
          The Sarvodaya Shanthi Sena Sandasaya (Peace Brigade) is a country
          wide youth force consisting of over 100,000 youth dedicated to peace
          building and community development. The main objective is to
          develop youth leadership to help encourage a disciplined society
          free of violence and suffering.
        </p>
        <p className="mt-5 text-lg leading-relaxed text-charcoal/85">
          Shanthi Sena is also engaged in changing the prevailing environment
          of war to that of peace through efforts to promote cooperation
          between ethnic and religious communities. The Shanthi Sena Movement
          holds events and gatherings which promote national unity and
          inter-religious cooperation.
        </p>
      </section>

      <section className="bg-cream-deep">
        <div className="mx-auto max-w-6xl px-5 py-16 lg:py-20">
          <h2 className="font-display text-3xl font-semibold text-maroon">
            How we work
          </h2>
          <p className="mt-3 max-w-2xl text-base text-charcoal/75">
            Proven, effective programmes used to achieve our objectives
            across the country.
          </p>
          <ul className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {PROGRAMMES.map((item) => (
              <li
                key={item}
                className="flex items-start gap-3 rounded-xl border border-charcoal/10 bg-white/70 p-4 text-sm font-medium text-charcoal/85"
              >
                <span
                  aria-hidden
                  className="mt-1 h-2 w-2 flex-shrink-0 rounded-full bg-orange"
                />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-16 lg:py-20">
        <h2 className="font-display text-3xl font-semibold text-green">
          Our team
        </h2>
        <p className="mt-3 max-w-2xl text-base text-charcoal/75">
          The long-established team at Shanthi Sena offers years of
          experience in the field of inter-religious dialogue, coupled with a
          nationwide network of communities in the north, south, east, and
          west.
        </p>
        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2">
          {TEAM.map((member) => (
            <div
              key={member.role}
              className="rounded-2xl border border-green/15 p-6"
            >
              <h3 className="font-display text-lg font-semibold text-maroon">
                {member.role}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-charcoal/75">
                {member.body}
              </p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
