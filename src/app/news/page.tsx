import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "News | Shanthi Sena",
  description: "Latest updates and stories from the Shanthi Sena Movement.",
};

const NEWS_ITEMS = [
  {
    date: "Coming soon",
    title: "District Peace Dialogue series",
    body: "Updates on our ongoing district-to-district Peace Dialogue series will be posted here as they happen.",
  },
  {
    date: "Coming soon",
    title: "Annual Amity Camp",
    body: "Details about our next nationwide Amity Camp, bringing together youth from every region.",
  },
  {
    date: "Coming soon",
    title: "Youth Leader Programme graduation",
    body: "Stories from graduates of our conflict-resolution Youth Leader Programme.",
  },
];

export default function NewsPage() {
  return (
    <>
      <section className="bg-maroon text-cream">
        <div className="mx-auto max-w-6xl px-5 py-16 lg:py-20">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-orange-soft">
            News
          </p>
          <h1 className="mt-4 max-w-2xl font-display text-4xl font-semibold leading-tight sm:text-5xl">
            Stories from across the brigade
          </h1>
        </div>
        <div className="thread-divider" aria-hidden />
      </section>

      <section className="mx-auto max-w-5xl px-5 py-16 lg:py-20">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {NEWS_ITEMS.map((item) => (
            <article
              key={item.title}
              className="flex flex-col rounded-2xl border border-charcoal/10 bg-white/70 p-6 shadow-sm"
            >
              <span className="text-xs font-semibold uppercase tracking-wide text-orange">
                {item.date}
              </span>
              <h2 className="mt-3 font-display text-xl font-semibold text-maroon">
                {item.title}
              </h2>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-charcoal/75">
                {item.body}
              </p>
            </article>
          ))}
        </div>

        <div className="mt-10 rounded-2xl border border-green/20 bg-green/5 p-6 text-center">
          <p className="text-sm text-charcoal/75">
            Want to share a story from your district?{" "}
            <a href="/contact" className="focus-ring rounded font-semibold text-green">
              Get in touch with us
            </a>
            .
          </p>
        </div>
      </section>
    </>
  );
}
