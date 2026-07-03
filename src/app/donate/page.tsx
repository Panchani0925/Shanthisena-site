import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Donate | Shanthi Sena",
  description:
    "Support the Shanthi Sena Movement's work building lasting peace in Sri Lanka.",
};

const WAYS_TO_HELP = [
  {
    title: "One-time gift",
    body: "A single contribution that goes directly toward running an Amity Camp, Peace Dialogue, or Youth Leader Programme.",
  },
  {
    title: "Monthly support",
    body: "Recurring support that lets us plan district-to-district exchanges and Peace Education workshops further in advance.",
  },
  {
    title: "Volunteer your time",
    body: "Join as a District Volunteer Coordinator, or support an upcoming camp or dialogue as a facilitator.",
  },
];

export default function DonatePage() {
  return (
    <>
      <section className="bg-maroon text-cream">
        <div className="mx-auto max-w-6xl px-5 py-16 lg:py-20">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-orange-soft">
            Donate
          </p>
          <h1 className="mt-4 max-w-2xl font-display text-4xl font-semibold leading-tight sm:text-5xl">
            Help us continue this work
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-cream/90">
            Shanthi Sena welcomes your support to help it continue its work in
            bringing about a lasting peace in Sri Lanka.
          </p>
        </div>
        <div className="thread-divider" aria-hidden />
      </section>

      <section className="mx-auto max-w-6xl px-5 py-16 lg:py-20">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
          {WAYS_TO_HELP.map((way) => (
            <div
              key={way.title}
              className="rounded-2xl border border-green/15 bg-white/70 p-6"
            >
              <h2 className="font-display text-lg font-semibold text-green">
                {way.title}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-charcoal/75">
                {way.body}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-10 rounded-2xl border border-orange/30 bg-orange/10 p-8 text-center">
          <h2 className="font-display text-2xl font-semibold text-maroon">
            Ready to contribute?
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-charcoal/80">
            Reach out to our team directly and we&apos;ll guide you through the
            best way to give — whether that&apos;s a one-time gift, monthly
            support, or your time as a volunteer.
          </p>
          <Link
            href="/contact"
            className="focus-ring mt-6 inline-block rounded-full bg-orange px-7 py-3 text-sm font-semibold text-charcoal transition-colors hover:bg-orange-soft"
          >
            Contact Us To Give
          </Link>
        </div>
      </section>
    </>
  );
}
