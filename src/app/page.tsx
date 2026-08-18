import Link from "next/link";
import { Hero } from "@/components/Hero";
import { Icon } from "@/components/Icon";
import { NewsCard } from "@/components/NewsCard";
import { Reveal } from "@/components/Reveal";
import { SectionHeader } from "@/components/SectionHeader";
import { StatCard } from "@/components/StatCard";
import {
  news,
  PLACEHOLDER_NOTE,
  stats,
  upcomingStats,
  whyCards,
} from "@/data/content";
import { site } from "@/data/site";

export default function HomePage() {
  return (
    <>
      <Hero />

      {/* Department snapshot */}
      <section className="relative bg-navy-950 pb-20" aria-label="Department statistics">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {[...stats, ...upcomingStats.slice(0, 2)].map((stat, i) => (
              <Reveal key={stat.label} delay={i * 90}>
                <StatCard stat={stat} dark />
              </Reveal>
            ))}
          </div>
          <Reveal className="mt-6 text-center">
            <p className="text-xs text-slate-500">
              Verified figures shown above. Additional department statistics
              will be published as they are officially confirmed.
            </p>
          </Reveal>
        </div>
      </section>

      {/* About preview */}
      <section className="bg-white bg-ai-grid-light py-20 sm:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <Reveal>
            <p className="font-display text-xs font-semibold tracking-[0.2em] text-electric-500 uppercase">
              About the Department
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-balance text-navy-900 sm:text-4xl">
              Where Computer Science meets{" "}
              <span className="text-ai-gradient">intelligence</span>
            </h2>
            <p className="mt-5 leading-relaxed text-slate-600">
              The B.Tech Artificial Intelligence and Data Science program,
              established in {site.programEstablished}, brings together
              Computer Science, Artificial Intelligence, Machine Learning, Data
              Science, Mathematics, Statistics, Data Analytics, Deep Learning
              and Intelligent Systems into one future-focused undergraduate
              degree.
            </p>
            <p className="mt-4 leading-relaxed text-slate-600">
              Sponsored by the {site.trust}, approved by {site.approvedBy} and
              affiliated to {site.affiliatedTo}, the program prepares students
              to design intelligent systems and turn data into decisions.
            </p>
            <Link
              href="/about"
              className="mt-7 inline-flex items-center gap-2 rounded-xl bg-navy-900 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-navy-700"
            >
              Explore Department <Icon name="arrow" className="size-4" />
            </Link>
          </Reveal>

          <Reveal delay={120}>
            <div className="relative overflow-hidden rounded-3xl border border-slate-200 bg-navy-950 p-8 shadow-2xl">
              <div className="bg-ai-grid absolute inset-0" aria-hidden="true" />
              <div className="relative">
                <div className="flex items-center gap-3">
                  <span
                    className="grid size-12 place-items-center rounded-2xl bg-gradient-to-br from-electric-500 to-neon-purple text-white"
                    aria-hidden="true"
                  >
                    <Icon name="brain" className="size-6" />
                  </span>
                  <div>
                    <p className="font-display text-lg font-semibold text-white">
                      Program Snapshot
                    </p>
                    <p className="text-xs text-slate-400">
                      {site.departmentName}
                    </p>
                  </div>
                </div>
                <dl className="mt-6 space-y-4 text-sm">
                  {(
                    [
                      ["Degree", "B.Tech — Artificial Intelligence & Data Science"],
                      ["Duration", "4 Years (8 Semesters)"],
                      ["Established", site.programEstablished],
                      ["Initial Intake", `${site.initialIntake} students`],
                      ["Affiliation", site.affiliatedTo],
                      ["Approval", site.approvedBy],
                    ] as const
                  ).map(([label, value]) => (
                    <div
                      key={label}
                      className="flex items-center justify-between gap-4 border-b border-white/10 pb-3 last:border-0 last:pb-0"
                    >
                      <dt className="text-slate-400">{label}</dt>
                      <dd className="text-right font-medium text-white">
                        {value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Why AI & DS */}
      <section className="bg-slate-50 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <SectionHeader
              eyebrow="Why AI & Data Science?"
              title="Choose a degree built for the future"
              description="Six reasons the AI&DS program prepares you for the most in-demand careers in technology."
            />
          </Reveal>
          <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {whyCards.map((card, i) => (
              <Reveal as="li" key={card.title} delay={(i % 3) * 90}>
                <div className="card-glow h-full rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                  <span
                    className="grid size-12 place-items-center rounded-2xl bg-gradient-to-br from-electric-500/15 to-neon-purple/15 text-electric-600"
                    aria-hidden="true"
                  >
                    <Icon name={card.icon} className="size-6" />
                  </span>
                  <h3 className="mt-4 font-display text-lg font-semibold text-navy-900">
                    {card.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {card.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* Dark highlight strip */}
      <section className="relative overflow-hidden bg-navy-950 bg-ai-grid py-20 sm:py-24">
        <div
          className="pointer-events-none absolute top-0 left-1/2 h-64 w-[36rem] -translate-x-1/2 rounded-full bg-neon-indigo/20 blur-3xl"
          aria-hidden="true"
        />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <SectionHeader
              dark
              eyebrow="Artificial Intelligence. Data Science. Innovation. Future."
              title="One department, endless possibilities"
              description="From laboratories and research to hackathons, projects and placements — the AI&DS department is building a complete ecosystem for future technologists."
            />
          </Reveal>
          <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {(
              [
                ["Academics", "Curriculum, syllabus and academic resources.", "/academics", "book"],
                ["Laboratories", "AI, ML, data science and computing labs.", "/laboratories", "flask"],
                ["Research", "Faculty and student research initiatives.", "/research", "brain"],
                ["Placements", "Career paths and placement preparation.", "/placements", "briefcase"],
              ] as const
            ).map(([title, text, href, icon], i) => (
              <Reveal as="li" key={title} delay={i * 90}>
                <Link
                  href={href}
                  className="card-glow block h-full rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur"
                >
                  <span
                    className="grid size-11 place-items-center rounded-xl bg-gradient-to-br from-electric-500/25 to-neon-purple/25 text-neon-cyan"
                    aria-hidden="true"
                  >
                    <Icon name={icon} className="size-5" />
                  </span>
                  <h3 className="mt-4 font-display text-lg font-semibold text-white">
                    {title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-400">
                    {text}
                  </p>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-neon-cyan">
                    Explore <Icon name="arrow" className="size-4" />
                  </span>
                </Link>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* Latest news */}
      <section className="bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <SectionHeader
              eyebrow="News & Announcements"
              title="Latest from the department"
            />
          </Reveal>
          {news.length > 0 ? (
            <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {news.slice(0, 3).map((item, i) => (
                <Reveal as="li" key={item.id} delay={i * 90}>
                  <NewsCard item={item} />
                </Reveal>
              ))}
            </ul>
          ) : (
            <p className="mt-10 text-center text-sm text-slate-500 italic">
              {PLACEHOLDER_NOTE}
            </p>
          )}
          <Reveal className="mt-10 text-center">
            <Link
              href="/news"
              className="inline-flex items-center gap-2 rounded-xl border border-electric-500/40 px-6 py-3 text-sm font-semibold text-electric-600 transition-colors hover:bg-electric-500/5"
            >
              View all news <Icon name="arrow" className="size-4" />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* CTA */}
      <section className="relative overflow-hidden bg-gradient-to-br from-navy-900 via-navy-800 to-electric-600 py-20">
        <div className="bg-ai-grid absolute inset-0" aria-hidden="true" />
        <div className="relative mx-auto max-w-4xl px-4 text-center sm:px-6">
          <Reveal>
            <h2 className="font-display text-3xl font-bold text-balance text-white sm:text-4xl">
              Ready to build the future with AI &amp; Data Science?
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-slate-300">
              Reach out to the department for admission enquiries, program
              details and campus visits.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Link
                href="/contact#admission-enquiry"
                className="rounded-xl bg-white px-6 py-3 text-sm font-semibold text-navy-900 shadow-xl transition-transform hover:scale-[1.03]"
              >
                Apply / Admission Enquiry
              </Link>
              <a
                href={site.collegeWebsite}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-white/30 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/10"
              >
                Visit College Website <Icon name="external" className="size-4" />
              </a>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
