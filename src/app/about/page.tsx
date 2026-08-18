import type { Metadata } from "next";
import { Icon } from "@/components/Icon";
import { PageHero } from "@/components/PageHero";
import { PlaceholderNote } from "@/components/PlaceholderNote";
import { Reveal } from "@/components/Reveal";
import { SectionHeader } from "@/components/SectionHeader";
import { StatCard } from "@/components/StatCard";
import { stats, upcomingStats } from "@/data/content";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "About the Department",
  description:
    "About the B.Tech Artificial Intelligence and Data Science department at SKP Engineering College — program overview, vision and verified facts.",
};

const pillars = [
  "Computer Science",
  "Artificial Intelligence",
  "Machine Learning",
  "Data Science",
  "Mathematics",
  "Statistics",
  "Data Analytics",
  "Deep Learning",
  "Intelligent Systems",
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About"
        title="About the Department"
        description={`The ${site.departmentName} program at ${site.collegeName}, established in ${site.programEstablished}.`}
      />

      <section className="bg-white bg-ai-grid-light py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-start gap-12 lg:grid-cols-2">
            <Reveal>
              <SectionHeader
                align="left"
                eyebrow="Who We Are"
                title="A program designed for the AI era"
              />
              <p className="mt-6 leading-relaxed text-slate-600">
                The B.Tech Artificial Intelligence and Data Science program
                combines the strongest foundations of modern computing with the
                most in-demand technologies of the decade. Students learn to
                design intelligent systems, train machine learning models,
                analyse large-scale data and build applications that solve
                real-world problems.
              </p>
              <p className="mt-4 leading-relaxed text-slate-600">
                {site.collegeName}, established in {site.collegeEstablished} and
                sponsored by the {site.trust}, is approved by {site.approvedBy}{" "}
                and affiliated to {site.affiliatedTo}. The AI&amp;DS
                undergraduate program began in the academic year{" "}
                {site.programEstablished} with an initial intake of{" "}
                {site.initialIntake} students.
              </p>
              <ul className="mt-8 flex flex-wrap gap-2" aria-label="Program pillars">
                {pillars.map((p) => (
                  <li
                    key={p}
                    className="rounded-full border border-electric-500/25 bg-electric-500/5 px-4 py-1.5 text-sm font-medium text-electric-600"
                  >
                    {p}
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal delay={120}>
              <div className="rounded-3xl border border-slate-200 bg-navy-950 bg-ai-grid p-8 shadow-xl">
                <h2 className="font-display text-xl font-semibold text-white">
                  Vision &amp; Mission
                </h2>
                <div className="mt-5 space-y-5">
                  <div className="flex gap-4">
                    <span
                      className="grid size-10 shrink-0 place-items-center rounded-xl bg-electric-500/20 text-neon-cyan"
                      aria-hidden="true"
                    >
                      <Icon name="spark" className="size-5" />
                    </span>
                    <div>
                      <h3 className="font-semibold text-white">Vision</h3>
                      <PlaceholderNote dark className="mt-2" />
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <span
                      className="grid size-10 shrink-0 place-items-center rounded-xl bg-neon-purple/20 text-neon-purple"
                      aria-hidden="true"
                    >
                      <Icon name="arrow" className="size-5" />
                    </span>
                    <div>
                      <h3 className="font-semibold text-white">Mission</h3>
                      <PlaceholderNote dark className="mt-2" />
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <span
                      className="grid size-10 shrink-0 place-items-center rounded-xl bg-neon-indigo/20 text-neon-indigo"
                      aria-hidden="true"
                    >
                      <Icon name="users" className="size-5" />
                    </span>
                    <div>
                      <h3 className="font-semibold text-white">
                        Head of the Department — Message
                      </h3>
                      <PlaceholderNote dark className="mt-2" />
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="bg-slate-50 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <SectionHeader
              eyebrow="Department at a Glance"
              title="Verified facts, honest placeholders"
              description="Only officially confirmed numbers are displayed. Remaining statistics are editable placeholders awaiting verified department data."
            />
          </Reveal>
          <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {[...stats, ...upcomingStats].map((stat, i) => (
              <Reveal as="li" key={stat.label} delay={(i % 3) * 90}>
                <StatCard stat={stat} />
              </Reveal>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
