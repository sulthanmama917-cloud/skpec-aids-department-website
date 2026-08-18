import type { Metadata } from "next";
import { Icon } from "@/components/Icon";
import { PageHero } from "@/components/PageHero";
import { PlaceholderNote } from "@/components/PlaceholderNote";
import { Reveal } from "@/components/Reveal";
import { SectionHeader } from "@/components/SectionHeader";
import { careerOpportunities, placementSupport } from "@/data/content";

export const metadata: Metadata = {
  title: "Placements & Careers",
  description:
    "Career opportunities, placement training and internships for AI&DS students at SKP Engineering College.",
};

export default function PlacementsPage() {
  return (
    <>
      <PageHero
        eyebrow="Placements & Careers"
        title="Careers in AI & Data Science"
        description="One of the most in-demand engineering paths — explore where an AI&DS degree can take you."
      />

      <section className="bg-white bg-ai-grid-light py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <SectionHeader
              eyebrow="Career Opportunities"
              title="Roles our graduates can pursue"
            />
          </Reveal>
          <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {careerOpportunities.map((role, i) => (
              <Reveal as="li" key={role} delay={(i % 5) * 70}>
                <div className="card-glow flex h-full items-center gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
                  <span
                    className="grid size-9 shrink-0 place-items-center rounded-lg bg-electric-500/10 text-electric-600"
                    aria-hidden="true"
                  >
                    <Icon name="briefcase" className="size-4" />
                  </span>
                  <span className="text-sm font-semibold text-navy-900">
                    {role}
                  </span>
                </div>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-navy-950 bg-ai-grid py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <SectionHeader
              dark
              eyebrow="Preparation"
              title="Placement Readiness"
              description="Coordinated with the college Training & Placement cell, the department supports students across every stage of placement preparation."
            />
          </Reveal>
          <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {placementSupport.map((item, i) => (
              <Reveal as="li" key={item.title} delay={(i % 3) * 90}>
                <div className="card-glow h-full rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur">
                  <span
                    className="grid size-11 place-items-center rounded-xl bg-gradient-to-br from-electric-500/25 to-neon-purple/25 text-neon-cyan"
                    aria-hidden="true"
                  >
                    <Icon name="briefcase" className="size-5" />
                  </span>
                  <h3 className="mt-4 font-display text-lg font-semibold text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-400 italic">
                    {item.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </ul>

          <Reveal className="mt-12">
            <PlaceholderNote
              dark
              text="Department-specific placement statistics, recruiter lists and internship records will be published here only after official confirmation by the Training & Placement cell."
            />
          </Reveal>
        </div>
      </section>
    </>
  );
}
