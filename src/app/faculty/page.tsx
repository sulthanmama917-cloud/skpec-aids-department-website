import type { Metadata } from "next";
import { FacultyDirectory } from "@/components/FacultyDirectory";
import { PageHero } from "@/components/PageHero";
import { PlaceholderNote } from "@/components/PlaceholderNote";
import { Reveal } from "@/components/Reveal";

export const metadata: Metadata = {
  title: "Faculty",
  description:
    "Faculty directory of the Department of Artificial Intelligence and Data Science at SKP Engineering College.",
};

export default function FacultyPage() {
  return (
    <>
      <PageHero
        eyebrow="People"
        title="Faculty Directory"
        description="Meet the educators and researchers of the AI&DS department. Official faculty profiles will be published as they are confirmed."
      />
      <section className="bg-slate-50 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <PlaceholderNote
              className="mb-8"
              text="Faculty profiles below are editable placeholders. Official names, qualifications, photos and contact details will be updated by the department — no unverified information is published."
            />
          </Reveal>
          <FacultyDirectory />
        </div>
      </section>
    </>
  );
}
