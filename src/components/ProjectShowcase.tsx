"use client";

import { useMemo, useState } from "react";
import { projectCategories, studentProjects } from "@/data/content";
import { ProjectCard } from "./ProjectCard";

export function ProjectShowcase() {
  const [category, setCategory] = useState<string>("All");

  const filtered = useMemo(
    () =>
      category === "All"
        ? studentProjects
        : studentProjects.filter((p) => p.category === category),
    [category],
  );

  return (
    <div>
      <div
        className="flex flex-wrap gap-2"
        role="group"
        aria-label="Filter projects by category"
      >
        {["All", ...projectCategories].map((c) => (
          <button
            key={c}
            type="button"
            onClick={() => setCategory(c)}
            aria-pressed={category === c}
            className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors ${
              category === c
                ? "bg-electric-500 text-white shadow-md shadow-electric-500/30"
                : "bg-slate-100 text-slate-600 hover:bg-slate-200"
            }`}
          >
            {c}
          </button>
        ))}
      </div>

      {filtered.length > 0 ? (
        <ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((p) => (
            <li key={p.id}>
              <ProjectCard project={p} />
            </li>
          ))}
        </ul>
      ) : (
        <p className="mt-8 rounded-xl border border-dashed border-slate-300 bg-slate-50 px-4 py-6 text-center text-sm text-slate-500">
          No projects in this category yet. Student projects will be showcased
          here as they are completed.
        </p>
      )}
    </div>
  );
}
