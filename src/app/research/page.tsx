import type { Metadata } from "next";
import { Icon } from "@/components/Icon";
import { PageHero } from "@/components/PageHero";
import { PlaceholderNote } from "@/components/PlaceholderNote";
import { Reveal } from "@/components/Reveal";
import { SectionHeader } from "@/components/SectionHeader";
import { researchAreas, researchCollections } from "@/data/content";

export const metadata: Metadata = {
  title: "Research & Innovation",
  description:
    "Research areas, publications, patents and innovation initiatives of the AI&DS department at SKP Engineering College.",
};

export default function ResearchPage() {
  return (
    <>
      <PageHero
        eyebrow="Research & Innovation"
        title="Research that shapes tomorrow"
        description="Exploring the frontiers of artificial intelligence and data science — from foundational methods to real-world applications."
      />

      <section className="bg-navy-950 bg-ai-grid py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <SectionHeader
              dark
              eyebrow="Focus Areas"
              title="Research Areas"
            />
          </Reveal>
          <ul className="mt-10 flex flex-wrap justify-center gap-3">
            {researchAreas.map((area, i) => (
              <Reveal as="li" key={area} delay={(i % 6) * 60}>
                <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-5 py-2.5 text-sm font-medium text-slate-200 backdrop-blur transition-colors hover:border-neon-cyan/50 hover:text-white">
                  <Icon name="brain" className="size-4 text-neon-cyan" />
                  {area}
                </span>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-white bg-ai-grid-light py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <SectionHeader
              eyebrow="Scholarly Activity"
              title="Research & Publications"
              description="No publications, patents or projects are listed until officially confirmed. Each section below is an editable placeholder managed by the department."
            />
          </Reveal>
          <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {researchCollections.map((collection, i) => (
              <Reveal as="li" key={collection.title} delay={(i % 3) * 90}>
                <div className="card-glow flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                  <span
                    className="grid size-11 place-items-center rounded-xl bg-gradient-to-br from-electric-500/15 to-neon-purple/15 text-electric-600"
                    aria-hidden="true"
                  >
                    <Icon name="flask" className="size-5" />
                  </span>
                  <h3 className="mt-4 font-display text-lg font-semibold text-navy-900">
                    {collection.title}
                  </h3>
                  <PlaceholderNote className="mt-3" text={collection.description} />
                </div>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
