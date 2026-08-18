import type { Metadata } from "next";
import { AchievementCard } from "@/components/AchievementCard";
import { Icon } from "@/components/Icon";
import { PageHero } from "@/components/PageHero";
import { PlaceholderNote } from "@/components/PlaceholderNote";
import { Reveal } from "@/components/Reveal";
import { SectionHeader } from "@/components/SectionHeader";
import { achievementCategories, achievements } from "@/data/content";

export const metadata: Metadata = {
  title: "Achievements",
  description:
    "Student and department achievements of the AI&DS department at SKP Engineering College — academics, hackathons, competitions and more.",
};

export default function AchievementsPage() {
  return (
    <>
      <PageHero
        eyebrow="Recognition"
        title="Achievements"
        description="Celebrating the accomplishments of AI&DS students and faculty — verified achievements only."
      />
      <section className="bg-white bg-ai-grid-light py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <SectionHeader
              eyebrow="Categories"
              title="Where our students shine"
            />
          </Reveal>
          <ul className="mt-10 grid gap-4 sm:grid-cols-3 lg:grid-cols-3">
            {achievementCategories.map((category, i) => (
              <Reveal as="li" key={category} delay={(i % 3) * 70}>
                <div className="card-glow flex h-full items-center gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
                  <span
                    className="grid size-9 shrink-0 place-items-center rounded-lg bg-amber-400/15 text-amber-500"
                    aria-hidden="true"
                  >
                    <Icon name="trophy" className="size-4" />
                  </span>
                  <span className="text-sm font-semibold text-navy-900">
                    {category}
                  </span>
                </div>
              </Reveal>
            ))}
          </ul>

          <div className="mt-14">
            {achievements.length > 0 ? (
              <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {achievements.map((item) => (
                  <li key={item.id}>
                    <AchievementCard item={item} />
                  </li>
                ))}
              </ul>
            ) : (
              <PlaceholderNote text="Student and faculty achievements — with names, events, results and certificates — will be published here once officially verified. No accomplishment is listed without confirmation." />
            )}
          </div>
        </div>
      </section>
    </>
  );
}
