import type { Metadata } from "next";
import { LabCard } from "@/components/LabCard";
import { PageHero } from "@/components/PageHero";
import { PlaceholderNote } from "@/components/PlaceholderNote";
import { Reveal } from "@/components/Reveal";
import { SectionHeader } from "@/components/SectionHeader";
import { laboratories } from "@/data/content";

export const metadata: Metadata = {
  title: "Laboratories",
  description:
    "AI, Machine Learning, Data Science and computing laboratories of the AI&DS department at SKP Engineering College.",
};

export default function LaboratoriesPage() {
  const confirmed = laboratories.filter((l) => l.confirmed);
  const pending = laboratories.filter((l) => !l.confirmed);

  return (
    <>
      <PageHero
        eyebrow="Facilities"
        title="Laboratories"
        description="Hands-on computing laboratories supporting the AI&DS curriculum. Only officially confirmed facilities are marked as confirmed."
      />
      <section className="bg-navy-950 bg-ai-grid py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <SectionHeader
              dark
              eyebrow="Learning by Building"
              title="Department Laboratories"
            />
          </Reveal>

          {confirmed.length > 0 && (
            <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {confirmed.map((lab, i) => (
                <Reveal as="li" key={lab.id} delay={(i % 3) * 90}>
                  <LabCard lab={lab} />
                </Reveal>
              ))}
            </ul>
          )}

          <Reveal className={confirmed.length > 0 ? "mt-14" : "mt-10"}>
            <PlaceholderNote
              dark
              text="The laboratories below are planned categories awaiting official confirmation. Equipment, software and experiment details will be updated by the department — nothing is claimed before verification."
            />
          </Reveal>
          <ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {pending.map((lab, i) => (
              <Reveal as="li" key={lab.id} delay={(i % 3) * 90}>
                <LabCard lab={lab} />
              </Reveal>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
