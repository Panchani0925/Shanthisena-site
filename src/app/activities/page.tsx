import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Activities | Shanthi Sena",
  description:
    "Explore the programmes Shanthi Sena runs nationwide — Amity Camps, Peace Dialogues, Youth Leader Programmes, and more.",
};

const ACTIVITIES = [
  {
    title: "Amity Camps",
    body: "Multi-day residential camps where youth from different ethnic and religious backgrounds live and work side by side, building friendships across lines that often divide communities.",
    color: "maroon",
  },
  {
    title: "Peace Dialogues",
    body: "Facilitated conversations that bring together voices from different districts to discuss reconciliation, shared history, and a common future.",
    color: "green",
  },
  {
    title: "District-to-District Youth Exchange",
    body: "Young people travel to a different district to live with host communities, exchanging perspectives and breaking down regional stereotypes.",
    color: "orange",
  },
  {
    title: "Peace Education",
    body: "Workshops and curricula that teach conflict resolution, empathy, and non-violent communication to young people and educators.",
    color: "green",
  },
  {
    title: "Meditation",
    body: "Guided meditation sessions that support emotional resilience and inner calm, especially for youth who have experienced conflict.",
    color: "maroon",
  },
  {
    title: "Youth Leader Programmes",
    body: "Structured training in conflict resolution, equipping a new generation of leaders to mediate disputes within their own communities.",
    color: "orange",
  },
  {
    title: "Pen Pal Programmes",
    body: "Letter-writing exchanges connecting youth in the north, south, east, and west — sustaining relationships beyond a single camp or event.",
    color: "green",
  },
];

const COLOR_MAP: Record<string, string> = {
  maroon: "border-maroon/20 text-maroon",
  green: "border-green/20 text-green",
  orange: "border-orange/30 text-orange",
};

export default function ActivitiesPage() {
  return (
    <>
      <section className="bg-maroon text-cream">
        <div className="mx-auto max-w-6xl px-5 py-16 lg:py-20">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-orange-soft">
            Activities
          </p>
          <h1 className="mt-4 max-w-2xl font-display text-4xl font-semibold leading-tight sm:text-5xl">
            Proven, effective programmes for lasting peace
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-cream/90">
            Each programme is designed to build trust between communities,
            one relationship at a time.
          </p>
        </div>
        <div className="thread-divider" aria-hidden />
      </section>

      <section className="mx-auto max-w-6xl px-5 py-16 lg:py-20">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {ACTIVITIES.map((activity) => (
            <article
              key={activity.title}
              className={`rounded-2xl border bg-white/70 p-7 shadow-sm ${COLOR_MAP[activity.color]}`}
            >
              <h2 className="font-display text-xl font-semibold">
                {activity.title}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-charcoal/80">
                {activity.body}
              </p>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
