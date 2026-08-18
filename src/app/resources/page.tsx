import type { Metadata } from "next";
import { Icon } from "@/components/Icon";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { SectionHeader } from "@/components/SectionHeader";
import { studentResources } from "@/data/content";

export const metadata: Metadata = {
  title: "Student Resources",
  description:
    "Curated external learning resources for AI&DS students — Anna University, NPTEL, SWAYAM, Kaggle, Google Colab and more.",
};

export default function ResourcesPage() {
  return (
    <>
      <PageHero
        eyebrow="Learning Toolkit"
        title="Student Resources"
        description="A curated portal of trusted external platforms to learn, practice and build alongside your coursework."
      />
      <section className="bg-white bg-ai-grid-light py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <SectionHeader
              eyebrow="External Resources"
              title="Learn beyond the classroom"
              description="All links below lead to external platforms operated by their respective organizations."
            />
          </Reveal>
          <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {studentResources.map((resource, i) => (
              <Reveal as="li" key={resource.name} delay={(i % 3) * 90}>
                <a
                  href={resource.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="card-glow flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
                >
                  <div className="flex items-center justify-between gap-3">
                    <h2 className="font-display text-lg font-semibold text-navy-900">
                      {resource.name}
                    </h2>
                    <span className="inline-flex items-center gap-1 rounded-full bg-amber-400/15 px-2.5 py-0.5 text-[11px] font-semibold text-amber-600">
                      External <Icon name="external" className="size-3" />
                    </span>
                  </div>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600">
                    {resource.description}
                  </p>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-electric-600">
                    Visit <Icon name="arrow" className="size-4" />
                  </span>
                </a>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
