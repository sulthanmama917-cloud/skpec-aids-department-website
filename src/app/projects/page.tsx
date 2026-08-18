import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { PlaceholderNote } from "@/components/PlaceholderNote";
import { ProjectShowcase } from "@/components/ProjectShowcase";
import { Reveal } from "@/components/Reveal";

export const metadata: Metadata = {
  title: "Student Projects",
  description:
    "AI, machine learning and data science projects built by students of the AI&DS department at SKP Engineering College.",
};

export default function ProjectsPage() {
  return (
    <>
      <PageHero
        eyebrow="Student Projects"
        title="Project Showcase"
        description="Real projects by AI&DS students — with source code and live demos where available."
      />
      <section className="bg-slate-50 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <PlaceholderNote
              className="mb-8"
              text="Showcase entries below are editable placeholders. Verified student projects will be published here as batches complete them."
            />
          </Reveal>
          <ProjectShowcase />
        </div>
      </section>
    </>
  );
}
