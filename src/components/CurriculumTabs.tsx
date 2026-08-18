"use client";

import { useState } from "react";
import { semesters } from "@/data/content";
import { Icon } from "./Icon";

export function CurriculumTabs() {
  const [active, setActive] = useState(0);
  const semester = semesters[active];

  return (
    <div>
      <div
        role="tablist"
        aria-label="Semesters"
        className="flex flex-wrap gap-2"
      >
        {semesters.map((sem, i) => (
          <button
            key={sem.number}
            role="tab"
            id={`tab-sem-${sem.number}`}
            aria-selected={active === i}
            aria-controls={`panel-sem-${sem.number}`}
            onClick={() => setActive(i)}
            className={`rounded-xl px-4 py-2.5 text-sm font-semibold transition-colors ${
              active === i
                ? "bg-gradient-to-r from-electric-500 to-neon-indigo text-white shadow-lg shadow-electric-500/30"
                : "border border-white/15 bg-white/5 text-slate-300 hover:border-neon-cyan/40 hover:text-white"
            }`}
          >
            Sem {sem.number}
          </button>
        ))}
      </div>

      <div
        role="tabpanel"
        id={`panel-sem-${semester.number}`}
        aria-labelledby={`tab-sem-${semester.number}`}
        className="mt-8 rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur sm:p-8"
      >
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h3 className="font-display text-xl font-semibold text-white">
            {semester.title}
          </h3>
          {semester.syllabusUrl ? (
            <a
              href={semester.syllabusUrl}
              className="inline-flex items-center gap-1.5 rounded-lg bg-electric-500 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-electric-600"
            >
              <Icon name="download" className="size-4" /> Official Syllabus (PDF)
            </a>
          ) : (
            <span className="inline-flex items-center gap-1.5 rounded-lg border border-dashed border-white/20 px-4 py-2 text-xs text-slate-400">
              <Icon name="download" className="size-4" /> Syllabus PDF — to be
              uploaded
            </span>
          )}
        </div>

        {semester.published && semester.subjects.length > 0 ? (
          <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {semester.subjects.map((subject) => (
              <li
                key={subject.code + subject.title}
                className="card-glow rounded-xl border border-white/10 bg-navy-800/60 p-4"
              >
                <p className="text-xs font-semibold tracking-wide text-neon-cyan">
                  {subject.code}
                </p>
                <p className="mt-1 text-sm font-medium text-white">
                  {subject.title}
                </p>
                <span className="mt-2 inline-block rounded-full bg-white/10 px-2 py-0.5 text-[11px] text-slate-300">
                  {subject.type}
                </span>
              </li>
            ))}
          </ul>
        ) : (
          <p className="mt-6 rounded-xl border border-dashed border-white/20 bg-white/5 px-4 py-6 text-center text-sm text-slate-400 italic">
            Official curriculum will be published here.
          </p>
        )}
      </div>
    </div>
  );
}
