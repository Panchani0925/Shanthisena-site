import Link from "next/link";
import ImageSlider from "@/components/ImageSlider";

const PILLARS = [
  {
    title: "Amity Camps",
    body: "Multi-day gatherings where youth from different ethnic and religious communities live, work, and reflect together.",
  },
  {
    title: "Peace Dialogues",
    body: "Structured conversations that bring district-level voices into a shared national conversation on reconciliation.",
  },
  {
    title: "Youth Leader Programmes",
    body: "Training in conflict resolution, equipping young leaders to de-escalate tension within their own communities.",
  },
  {
    title: "Pen Pal Programmes",
    body: "Cross-district letter exchanges that connect young people across the north, south, east, and west.",
  },
];

const STATS = [
  { value: "100,000+", label: "Youth members nationwide" },
  { value: "34", label: "District volunteer coordinators" },
  { value: "4", label: "Regions united — N, S, E, W" },
];

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-maroon text-cream">
        <div
          aria-hidden
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              "radial-gradient(circle at 20% 20%, var(--color-orange) 0, transparent 35%), radial-gradient(circle at 85% 60%, var(--color-green) 0, transparent 40%)",
          }}
        />
        <div className="relative mx-auto max-w-6xl px-5 py-14 lg:py-20">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-2 lg:items-center">
            {/* Left — text */}
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-orange-soft">
                #shanthisena &nbsp;·&nbsp; #youthforpeace
              </p>
              <h1 className="mt-5 font-display text-4xl font-semibold leading-tight sm:text-5xl">
                One peace brigade. Every community. No exceptions.
              </h1>
              <p className="mt-6 text-base leading-relaxed text-cream/90 sm:text-lg">
                The Sarvodaya Shanthi Sena Sandasaya (Peace Brigade) is a
                countrywide youth force of over 100,000 people dedicated to peace
                building and community development — turning the environment of
                war into one of cooperation between ethnic and religious
                communities.
              </p>
              <div className="mt-9 flex flex-wrap gap-4">
                <Link
                  href="/about"
                  className="focus-ring rounded-full bg-orange px-7 py-3 text-sm font-semibold text-charcoal transition-colors hover:bg-orange-soft"
                >
                  Learn About Us
                </Link>
                <Link
                  href="/donate"
                  className="focus-ring rounded-full border border-cream/40 px-7 py-3 text-sm font-semibold text-cream transition-colors hover:bg-cream/10"
                >
                  Support Our Work
                </Link>
              </div>
            </div>

            {/* Right — photo slider */}
            <div className="w-full">
              <ImageSlider />
            </div>
          </div>
        </div>
        <div className="thread-divider" aria-hidden />
      </section>

      {/* Video */}
      <section className="bg-cream-deep">
        <div className="mx-auto max-w-5xl px-5 py-16">
          <div className="aspect-video overflow-hidden rounded-2xl border border-charcoal/10 shadow-lg">
            <iframe
              className="h-full w-full"
              src="https://www.youtube.com/embed/6dTbqX5yQ1M"
              title="Shanthi Sena — Youth for Peace"
              allowFullScreen
            />
          </div>
        </div>
      </section>

      {/* Mission */}
      <section className="mx-auto max-w-6xl px-5 py-16 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:items-center">
          <div className="flex h-full items-stretch">
            <div className="thread-divider-vertical mr-6 rounded-full" aria-hidden />
            <div>
              <h2 className="font-display text-3xl font-semibold text-maroon sm:text-4xl">
                Building a disciplined society, free of violence and
                suffering
              </h2>
              <p className="mt-5 text-base leading-relaxed text-charcoal/80">
                Our main objective is to develop youth leadership that
                encourages a disciplined, non-violent society. Shanthi Sena is
                also engaged in changing the prevailing environment of war
                into one of peace, through efforts that promote cooperation
                between ethnic and religious communities — holding events and
                gatherings that build national unity.
              </p>
              <p className="mt-4 text-base leading-relaxed text-charcoal/80">
                Our long-established team brings years of experience in
                inter-religious dialogue, backed by a nationwide network of
                communities in the north, south, east, and west.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {PILLARS.map((pillar) => (
              <div
                key={pillar.title}
                className="rounded-2xl border border-maroon/10 bg-white/60 p-6 shadow-sm"
              >
                <h3 className="font-display text-lg font-semibold text-green">
                  {pillar.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-charcoal/75">
                  {pillar.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-green text-cream">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-8 px-5 py-14 sm:grid-cols-3">
          {STATS.map((stat) => (
            <div key={stat.label} className="text-center sm:text-left">
              <p className="font-display text-4xl font-semibold">
                {stat.value}
              </p>
              <p className="mt-1 text-sm text-cream/85">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-6xl px-5 py-16 text-center lg:py-20">
        <h2 className="font-display text-3xl font-semibold text-maroon sm:text-4xl">
          Shanthi Sena welcomes your support
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-charcoal/80">
          Help us continue our work bringing about a lasting peace in Sri
          Lanka — through your time, your voice, or your contribution.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <Link
            href="/donate"
            className="focus-ring rounded-full bg-orange px-7 py-3 text-sm font-semibold text-charcoal transition-colors hover:bg-orange-soft"
          >
            Donate Now
          </Link>
          <Link
            href="/contact"
            className="focus-ring rounded-full border border-maroon/30 px-7 py-3 text-sm font-semibold text-maroon transition-colors hover:bg-maroon/5"
          >
            Get In Touch
          </Link>
        </div>
      </section>
    </>
  );
}
