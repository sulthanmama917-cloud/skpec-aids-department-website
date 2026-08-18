import type { Metadata } from "next";
import { CurriculumTabs } from "@/components/CurriculumTabs";
import { Icon } from "@/components/Icon";
import { PageHero } from "@/components/PageHero";
import { PlaceholderNote } from "@/components/PlaceholderNote";
import { Reveal } from "@/components/Reveal";
import { SectionHeader } from "@/components/SectionHeader";
import { academicDocuments } from "@/data/content";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Academics",
  description:
    "B.Tech Artificial Intelligence and Data Science program at SKP Engineering College — overview, duration, eligibility, curriculum and semester-wise subjects.",
};

const programFacts = [
  { label: "Program", value: site.departmentName },
  { label: "Duration", value: "4 Years (8 Semesters)" },
  { label: "Established", value: site.programEstablished },
  { label: "Initial Intake", value: `${site.initialIntake} students` },
  { label: "Affiliation", value: site.affiliatedTo },
  { label: "Approval", value: site.approvedBy },
];

const curriculumAspects = [
  {
    title: "Eligibility",
    text: "As per Anna University and Government of Tamil Nadu admission norms. Official eligibility criteria will be published here.",
  },
  {
    title: "Laboratory Courses",
    text: "Hands-on lab courses accompany the theory curriculum. Official laboratory list will be published here.",
  },
  {
    title: "Projects",
    text: "Mini projects and a final-year capstone project. Official project guidelines will be published here.",
  },
  {
    title: "Internships",
    text: "Industry internships as per the curriculum. Official internship requirements will be published here.",
  },
  {
    title: "Electives",
    text: "Professional and open electives as per Anna University regulations. Official elective lists will be published here.",
  },
  {
    title: "Skill Development",
    text: "Value-added and skill development courses. Official details will be published here.",
  },
];

export default function AcademicsPage() {
  return (
    <>
      <PageHero
        eyebrow="Academics"
        title="Programs & Curriculum"
        description="Program structure, curriculum and academic resources for the B.Tech AI & Data Science degree."
      />

      <section className="bg-white bg-ai-grid-light py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-start gap-12 lg:grid-cols-2">
            <Reveal>
              <SectionHeader
                align="left"
                eyebrow="Undergraduate Program"
                title="B.Tech Artificial Intelligence and Data Science"
              />
              <p className="mt-6 leading-relaxed text-slate-600">
                A four-year undergraduate engineering program that builds deep
                expertise across artificial intelligence, machine learning, data
                science and intelligent systems, on a strong computer science
                and mathematics foundation.
              </p>
              <dl className="mt-8 overflow-hidden rounded-2xl border border-slate-200">
                {programFacts.map((fact, i) => (
                  <div
                    key={fact.label}
                    className={`flex flex-col gap-1 px-5 py-3.5 sm:flex-row sm:items-center sm:justify-between ${
                      i % 2 === 0 ? "bg-slate-50" : "bg-white"
                    }`}
                  >
                    <dt className="text-sm font-medium text-slate-500">
                      {fact.label}
                    </dt>
                    <dd className="text-sm font-semibold text-navy-900">
                      {fact.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </Reveal>

            <Reveal delay={120}>
              <div className="rounded-3xl border border-slate-200 bg-white p-7 shadow-lg">
                <h2 className="font-display text-lg font-semibold text-navy-900">
                  Official Academic Documents
                </h2>
                <p className="mt-2 text-sm text-slate-600">
                  Administrators can upload the following official documents.
                  They will appear here and on the Downloads page.
                </p>
                <ul className="mt-5 space-y-3">
                  {academicDocuments.map((doc) => (
                    <li
                      key={doc}
                      className="flex items-center gap-3 rounded-xl border border-dashed border-slate-300 bg-slate-50 px-4 py-3 text-sm text-slate-600"
                    >
                      <Icon
                        name="download"
                        className="size-4 shrink-0 text-electric-500"
                      />
                      {doc} — to be uploaded
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>

          <Reveal className="mt-14">
            <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {curriculumAspects.map((aspect) => (
                <li
                  key={aspect.title}
                  className="card-glow rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
                >
                  <h3 className="font-display text-base font-semibold text-navy-900">
                    {aspect.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600 italic">
                    {aspect.text}
                  </p>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      <section className="bg-navy-950 bg-ai-grid py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <SectionHeader
              dark
              eyebrow="Curriculum"
              title="Semester-wise Curriculum"
              description="Official Anna University curriculum will be published semester by semester. Select a semester to view subjects and download syllabus PDFs when available."
            />
          </Reveal>
          <Reveal className="mt-12">
            <CurriculumTabs />
          </Reveal>
          <Reveal className="mt-8">
            <PlaceholderNote
              dark
              text="Official curriculum details are published only after confirmation by the department and Anna University."
            />
          </Reveal>
        </div>
      </section>
    </>
  );
}
