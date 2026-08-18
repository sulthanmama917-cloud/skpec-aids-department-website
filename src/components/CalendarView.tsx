"use client";

import { useMemo, useState } from "react";
import {
  calendarCategoryColors,
  calendarEvents,
  type CalendarCategory,
} from "@/data/content";
import { Icon } from "./Icon";

const WEEKDAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

export function CalendarView() {
  const today = new Date();
  const [year, setYear] = useState(today.getFullYear());
  const [month, setMonth] = useState(today.getMonth());

  const monthLabel = new Date(year, month, 1).toLocaleDateString("en-IN", {
    month: "long",
    year: "numeric",
  });

  const cells = useMemo(() => {
    const firstDay = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const list: ({ day: number; events: typeof calendarEvents } | null)[] = [];
    for (let i = 0; i < firstDay; i++) list.push(null);
    for (let day = 1; day <= daysInMonth; day++) {
      const dateStr = `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
      list.push({
        day,
        events: calendarEvents.filter((e) => e.date === dateStr),
      });
    }
    return list;
  }, [year, month]);

  const prev = () => {
    if (month === 0) {
      setMonth(11);
      setYear((y) => y - 1);
    } else setMonth((m) => m - 1);
  };
  const next = () => {
    if (month === 11) {
      setMonth(0);
      setYear((y) => y + 1);
    } else setMonth((m) => m + 1);
  };

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="font-display text-xl font-semibold text-navy-900">
          {monthLabel}
        </h2>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={prev}
            aria-label="Previous month"
            className="grid size-9 place-items-center rounded-lg border border-slate-300 text-slate-600 hover:bg-slate-100"
          >
            <Icon name="chevron" className="size-4 rotate-90" />
          </button>
          <button
            type="button"
            onClick={next}
            aria-label="Next month"
            className="grid size-9 place-items-center rounded-lg border border-slate-300 text-slate-600 hover:bg-slate-100"
          >
            <Icon name="chevron" className="size-4 -rotate-90" />
          </button>
        </div>
      </div>

      <div className="mt-5 overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="min-w-[640px]">
          <div className="grid grid-cols-7 border-b border-slate-200 bg-slate-50">
            {WEEKDAYS.map((d) => (
              <div
                key={d}
                className="px-2 py-2.5 text-center text-xs font-semibold tracking-wide text-slate-500 uppercase"
              >
                {d}
              </div>
            ))}
          </div>
          <div className="grid grid-cols-7">
            {cells.map((cell, i) => (
              <div
                key={i}
                className="min-h-24 border-b border-r border-slate-100 p-2 last:border-r-0 [&:nth-child(7n)]:border-r-0"
              >
                {cell && (
                  <>
                    <span className="text-xs font-medium text-slate-500">
                      {cell.day}
                    </span>
                    <ul className="mt-1 space-y-1">
                      {cell.events.map((e) => (
                        <li
                          key={e.id}
                          title={`${e.title} — ${e.description}`}
                          className={`truncate rounded px-1.5 py-0.5 text-[11px] font-medium text-white ${calendarCategoryColors[e.category]}`}
                        >
                          {e.title}
                        </li>
                      ))}
                    </ul>
                  </>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      <ul
        className="mt-6 flex flex-wrap gap-x-5 gap-y-2"
        aria-label="Event category legend"
      >
        {(
          Object.entries(calendarCategoryColors) as [
            CalendarCategory,
            string,
          ][]
        ).map(([cat, color]) => (
          <li key={cat} className="flex items-center gap-2 text-xs text-slate-600">
            <span className={`size-2.5 rounded-full ${color}`} aria-hidden="true" />
            {cat}
          </li>
        ))}
      </ul>

      {calendarEvents.length === 0 && (
        <p className="mt-6 rounded-xl border border-dashed border-slate-300 bg-slate-50 px-4 py-5 text-center text-sm text-slate-500 italic">
          Department events, workshops, seminars, hackathons, exams and guest
          lectures will be published on this calendar.
        </p>
      )}
    </div>
  );
}
