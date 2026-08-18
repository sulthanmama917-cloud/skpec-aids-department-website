import Link from "next/link";
import { site } from "@/data/site";
import { NeuralCanvas } from "./NeuralCanvas";

const heroButtons = [
  { label: "Explore Department", href: "/about", primary: true },
  { label: "Programs & Curriculum", href: "/academics", primary: false },
  { label: "Faculty", href: "/faculty", primary: false },
  { label: "Student Activities", href: "/student-activities", primary: false },
  { label: "Contact Department", href: "/contact", primary: false },
];

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-navy-950">
      <NeuralCanvas className="absolute inset-0 h-full w-full" />
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-navy-950/40 via-transparent to-navy-950"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -top-40 left-1/4 h-96 w-96 rounded-full bg-neon-purple/20 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -right-24 bottom-0 h-96 w-96 rounded-full bg-electric-500/20 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative mx-auto flex max-w-7xl flex-col items-center px-4 py-24 text-center sm:px-6 sm:py-32 lg:px-8 lg:py-36">
        <p className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-xs font-medium tracking-wide text-slate-300 backdrop-blur">
          <span
            className="inline-block size-1.5 rounded-full bg-neon-cyan"
            aria-hidden="true"
          />
          {site.collegeNameUpper} · Approved by {site.approvedBy} · Affiliated
          to {site.affiliatedTo}
        </p>

        <h1 className="mt-8 max-w-4xl font-display text-4xl leading-tight font-extrabold tracking-tight text-balance text-white sm:text-6xl lg:text-7xl">
          B.Tech <span className="text-ai-gradient">Artificial Intelligence</span>{" "}
          &amp; <span className="text-ai-gradient">Data Science</span>
        </h1>

        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-slate-300 sm:text-xl">
          {site.heroTagline}
        </p>

        <p className="mt-3 font-display text-sm font-semibold tracking-[0.3em] text-neon-cyan uppercase">
          {site.tagline}
        </p>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
          {heroButtons.map((btn) => (
            <Link
              key={btn.href + btn.label}
              href={btn.href}
              className={
                btn.primary
                  ? "rounded-xl bg-gradient-to-r from-electric-500 to-neon-indigo px-6 py-3 text-sm font-semibold text-white shadow-xl shadow-electric-500/30 transition-transform hover:scale-[1.04]"
                  : "rounded-xl border border-white/15 bg-white/5 px-6 py-3 text-sm font-semibold text-slate-200 backdrop-blur transition-colors hover:border-neon-cyan/50 hover:text-white"
              }
            >
              {btn.label}
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
