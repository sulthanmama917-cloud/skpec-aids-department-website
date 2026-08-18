import type { Metadata } from "next";
import { ContactForm } from "@/components/ContactForm";
import { Icon } from "@/components/Icon";
import { PageHero } from "@/components/PageHero";
import { PlaceholderNote } from "@/components/PlaceholderNote";
import { Reveal } from "@/components/Reveal";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Contact the Department",
  description:
    "Contact the Department of Artificial Intelligence and Data Science at SKP Engineering College, Tiruvannamalai — address, email, map and admission enquiry.",
};

const mapsEmbedUrl = `https://www.google.com/maps?q=${encodeURIComponent(site.mapsQuery)}&output=embed`;
const mapsLinkUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(site.mapsQuery)}`;

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Get in Touch"
        title="Contact the Department"
        description="Questions about admissions, the program or campus visits — we would love to hear from you."
      />

      <section className="bg-slate-50 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-2">
            <Reveal>
              <div className="space-y-6">
                <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                  <h2 className="flex items-center gap-2 font-display text-lg font-semibold text-navy-900">
                    <Icon name="pin" className="size-5 text-electric-500" />
                    Address
                  </h2>
                  <address className="mt-3 text-sm leading-relaxed text-slate-600 not-italic">
                    <strong className="text-navy-900">
                      {site.collegeNameUpper}
                    </strong>
                    <br />
                    Department of Artificial Intelligence &amp; Data Science
                    <br />
                    {site.address.line1}
                    <br />
                    {site.address.line2}
                    <br />
                    {site.address.line3}
                  </address>
                  <a
                    href={mapsLinkUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-electric-600 hover:text-electric-500"
                  >
                    Open in Google Maps{" "}
                    <Icon name="external" className="size-4" />
                  </a>
                </div>

                <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                  <h2 className="font-display text-lg font-semibold text-navy-900">
                    Contact Details
                  </h2>
                  <ul className="mt-4 space-y-3 text-sm text-slate-600">
                    <li className="flex items-center gap-3">
                      <Icon
                        name="mail"
                        className="size-4 shrink-0 text-electric-500"
                      />
                      <a
                        href={`mailto:${site.departmentEmail}`}
                        className="hover:text-electric-600"
                      >
                        {site.departmentEmail}
                      </a>
                      <span className="text-xs text-slate-400 italic">
                        (placeholder — to be verified)
                      </span>
                    </li>
                    <li className="flex items-center gap-3">
                      <Icon
                        name="phone"
                        className="size-4 shrink-0 text-electric-500"
                      />
                      <span>{site.phone}</span>
                      <span className="text-xs text-slate-400 italic">
                        (placeholder — to be verified)
                      </span>
                    </li>
                  </ul>
                  <a
                    href={`https://wa.me/?text=${encodeURIComponent(
                      "Hello, I would like to enquire about the B.Tech AI & Data Science program at SKP Engineering College.",
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-5 inline-flex items-center gap-2 rounded-xl bg-emerald-500 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-emerald-500/30 transition-transform hover:scale-[1.02]"
                  >
                    <Icon name="phone" className="size-4" /> WhatsApp Enquiry
                  </a>
                  <p className="mt-3 text-xs text-slate-400 italic">
                    A dedicated department WhatsApp number will be linked once
                    officially available.
                  </p>
                </div>

                <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
                  <iframe
                    title="Map — SKP Engineering College, Tiruvannamalai"
                    src={mapsEmbedUrl}
                    className="h-64 w-full"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    allowFullScreen
                  />
                </div>
              </div>
            </Reveal>

            <Reveal delay={120}>
              <div className="space-y-6">
                <ContactForm
                  id="admission-enquiry"
                  heading="Admission Enquiry"
                  defaultSubject="Admission Enquiry — B.Tech AI & Data Science"
                />
                <ContactForm
                  id="general-contact"
                  heading="General Contact Form"
                />
                <PlaceholderNote text="Official department email and phone numbers will be published after verification. Until then, please use the main college website for confirmed contact channels." />
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
