import type { Metadata } from "next";
import Link from "next/link";
import { EventCard } from "@/components/EventCard";
import { Icon } from "@/components/Icon";
import { PageHero } from "@/components/PageHero";
import { PlaceholderNote } from "@/components/PlaceholderNote";
import { Reveal } from "@/components/Reveal";
import { SectionHeader } from "@/components/SectionHeader";
import { activities, activityCategories, club } from "@/data/content";

export const metadata: Metadata = {
  title: "Student Activities",
  description:
    "Technical events, hackathons, workshops, seminars and the AI & Data Science Club at SKP Engineering College.",
};

export default function StudentActivitiesPage() {
  return (
    <>
      <PageHero
        eyebrow="Campus Life"
        title="Student Activities"
        description="Hackathons, workshops, coding contests, industrial visits and more — life beyond the classroom in the AI&DS department."
      />

      {/* Categories overview */}
      <section className="bg-white bg-ai-grid-light py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <SectionHeader
              eyebrow="Get Involved"
              title="Activity Categories"
            />
          </Reveal>
          <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {activityCategories.map((category, i) => (
              <Reveal as="li" key={category} delay={(i % 5) * 70}>
                <div className="card-glow flex h-full items-center gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
                  <span
                    className="grid size-9 shrink-0 place-items-center rounded-lg bg-electric-500/10 text-electric-600"
                    aria-hidden="true"
                  >
                    <Icon name="spark" className="size-4" />
                  </span>
                  <span className="text-sm font-semibold text-navy-900">
                    {category}
                  </span>
                </div>
              </Reveal>
            ))}
          </ul>

          <div className="mt-14">
            {activities.length > 0 ? (
              <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {activities.map((activity) => (
                  <li key={activity.id}>
                    <EventCard activity={activity} />
                  </li>
                ))}
              </ul>
            ) : (
              <PlaceholderNote text="Upcoming and past department activities — technical events, hackathons, workshops, seminars, coding contests, project expos, industrial visits, guest lectures and AI competitions — will be listed here with dates, photos and registration links." />
            )}
          </div>
        </div>
      </section>

      {/* Club */}
      <section
        id="ai-ds-club"
        className="relative overflow-hidden bg-navy-950 bg-ai-grid py-20"
      >
        <div
          className="pointer-events-none absolute -top-24 right-0 h-72 w-72 rounded-full bg-neon-purple/20 blur-3xl"
          aria-hidden="true"
        />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <Reveal>
              <p className="font-display text-xs font-semibold tracking-[0.2em] text-neon-cyan uppercase">
                Department Technical Club
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold text-white sm:text-4xl">
                {club.name}
              </h2>
              <p className="mt-5 leading-relaxed text-slate-300">
                {club.purpose}
              </p>
              <Link
                href="/contact"
                className="mt-7 inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-electric-500 to-neon-indigo px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-electric-500/30 transition-transform hover:scale-[1.03]"
              >
                Join / Contact the Club <Icon name="arrow" className="size-4" />
              </Link>
            </Reveal>
            <Reveal delay={120}>
              <ul className="grid gap-3 sm:grid-cols-2">
                {club.features.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/5 px-4 py-3.5 text-sm font-medium text-slate-200 backdrop-blur"
                  >
                    <Icon
                      name="spark"
                      className="size-4 shrink-0 text-neon-cyan"
                    />
                    {feature}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
