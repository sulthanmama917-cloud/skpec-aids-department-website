import type { Metadata } from "next";
import { CalendarView } from "@/components/CalendarView";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";

export const metadata: Metadata = {
  title: "Events Calendar",
  description:
    "Workshops, seminars, hackathons, exams, competitions and guest lectures — the AI&DS department events calendar at SKP Engineering College.",
};

export default function EventsPage() {
  return (
    <>
      <PageHero
        eyebrow="Plan Ahead"
        title="Events Calendar"
        description="Workshops, seminars, hackathons, exams, competitions, guest lectures and department events — color-coded by category."
      />
      <section className="bg-slate-50 py-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <CalendarView />
          </Reveal>
        </div>
      </section>
    </>
  );
}
