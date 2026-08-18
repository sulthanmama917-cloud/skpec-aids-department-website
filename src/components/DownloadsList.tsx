"use client";

import { useMemo, useState } from "react";
import { downloadCategories, downloads } from "@/data/content";
import { Icon } from "./Icon";

export function DownloadsList() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<string>("All");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return downloads.filter((d) => {
      const matchesQuery =
        !q ||
        d.title.toLowerCase().includes(q) ||
        d.category.toLowerCase().includes(q);
      const matchesCategory = category === "All" || d.category === category;
      return matchesQuery && matchesCategory;
    });
  }, [query, category]);

  return (
    <div>
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <label className="relative w-full max-w-md">
          <span className="sr-only">Search downloads</span>
          <Icon
            name="search"
            className="pointer-events-none absolute top-1/2 left-3 size-5 -translate-y-1/2 text-slate-400"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search documents…"
            className="w-full rounded-xl border border-slate-300 bg-white py-2.5 pr-4 pl-10 text-sm shadow-sm focus:border-electric-500"
          />
        </label>
        <div
          className="flex flex-wrap gap-2"
          role="group"
          aria-label="Filter downloads by category"
        >
          {["All", ...downloadCategories].map((c) => (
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
      </div>

      {filtered.length > 0 ? (
        <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((d) => (
            <li
              key={d.id}
              className="card-glow flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
            >
              <span
                className="grid size-11 shrink-0 place-items-center rounded-xl bg-electric-500/10 text-electric-600"
                aria-hidden="true"
              >
                <Icon name="download" className="size-5" />
              </span>
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-semibold text-navy-900">
                  {d.title}
                </p>
                <p className="text-xs text-slate-500">{d.category}</p>
              </div>
              {d.available && d.url ? (
                <a
                  href={d.url}
                  className="rounded-lg bg-electric-500 px-3 py-1.5 text-xs font-semibold text-white hover:bg-electric-600"
                >
                  Download
                </a>
              ) : (
                <span className="rounded-lg border border-dashed border-slate-300 px-3 py-1.5 text-xs text-slate-400 italic">
                  Pending
                </span>
              )}
            </li>
          ))}
        </ul>
      ) : (
        <p className="mt-8 rounded-xl border border-dashed border-slate-300 bg-slate-50 px-4 py-6 text-center text-sm text-slate-500">
          No documents match your search.
        </p>
      )}
    </div>
  );
}
