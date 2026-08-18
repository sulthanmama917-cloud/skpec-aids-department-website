import type { Metadata } from "next";
import { DownloadsList } from "@/components/DownloadsList";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";

export const metadata: Metadata = {
  title: "Downloads",
  description:
    "Syllabus, regulations, timetables, academic calendars, circulars and forms from the AI&DS department at SKP Engineering College.",
};

export default function DownloadsPage() {
  return (
    <>
      <PageHero
        eyebrow="Documents"
        title="Downloads"
        description="Official syllabi, regulations, timetables, academic calendars, circulars, forms and student resources."
      />
      <section className="bg-slate-50 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <DownloadsList />
          </Reveal>
        </div>
      </section>
    </>
  );
}
