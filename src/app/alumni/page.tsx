import type { Metadata } from "next";
import { ContactForm } from "@/components/ContactForm";
import { Icon } from "@/components/Icon";
import { PageHero } from "@/components/PageHero";
import { PlaceholderNote } from "@/components/PlaceholderNote";
import { Reveal } from "@/components/Reveal";
import { SectionHeader } from "@/components/SectionHeader";
import { alumni } from "@/data/content";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Alumni",
  description:
    "Alumni network of the AI&DS department at SKP Engineering College — profiles, career journeys and testimonials.",
};

export default function AlumniPage() {
  return (
    <>
      <PageHero
        eyebrow="Alumni"
        title="Alumni Network"
        description={`The first AI&DS batch joined in ${site.programEstablished} — our alumni network begins with the graduating class of 2027.`}
      />

      <section className="bg-white bg-ai-grid-light py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <SectionHeader
              eyebrow="Our Graduates"
              title="Alumni Profiles"
            />
          </Reveal>
          {alumni.length > 0 ? (
            <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {alumni.map((person) => (
                <li
                  key={person.id}
                  className="card-glow rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
                >
                  <div className="flex items-center gap-4">
                    {person.photo ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={person.photo}
                        alt={`Portrait of ${person.name}`}
                        className="size-14 rounded-full object-cover"
                      />
                    ) : (
                      <span
                        className="grid size-14 place-items-center rounded-full bg-electric-500/10 text-electric-600"
                        aria-hidden="true"
                      >
                        <Icon name="users" className="size-6" />
                      </span>
                    )}
                    <div>
                      <h3 className="font-display text-lg font-semibold text-navy-900">
                        {person.name}
                      </h3>
                      <p className="text-sm text-slate-500">
                        Class of {person.graduationYear}
                      </p>
                    </div>
                  </div>
                  <p className="mt-4 text-sm font-medium text-electric-600">
                    {person.role} · {person.company}
                  </p>
                  <p className="mt-2 text-sm text-slate-600">{person.journey}</p>
                  <blockquote className="mt-3 border-l-2 border-electric-500/40 pl-3 text-sm text-slate-500 italic">
                    {person.testimonial}
                  </blockquote>
                </li>
              ))}
            </ul>
          ) : (
            <Reveal className="mt-10">
              <PlaceholderNote text="Alumni profiles, career journeys and testimonials will appear here as our first batches graduate. Graduates can register below to join the alumni network." />
            </Reveal>
          )}
        </div>
      </section>

      <section className="bg-slate-50 py-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <ContactForm
              id="alumni-registration"
              heading="Alumni Registration"
              defaultSubject="AI&DS Alumni Registration"
            />
          </Reveal>
        </div>
      </section>
    </>
  );
}
