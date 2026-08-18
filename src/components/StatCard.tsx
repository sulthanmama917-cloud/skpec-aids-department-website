import type { Stat } from "@/data/content";
import { Counter } from "./Counter";

interface StatCardProps {
  stat: Stat;
  dark?: boolean;
}

export function StatCard({ stat, dark = false }: StatCardProps) {
  return (
    <div
      className={`card-glow rounded-2xl border p-6 text-center ${
        dark
          ? "border-white/10 bg-white/5 backdrop-blur"
          : "border-slate-200 bg-white shadow-sm"
      }`}
    >
      <p
        className={`font-display text-4xl font-extrabold tracking-tight sm:text-5xl ${
          dark ? "text-ai-gradient" : "text-electric-600"
        }`}
      >
        {stat.numericValue !== undefined ? (
          <Counter target={stat.numericValue} suffix={stat.suffix} />
        ) : (
          stat.value
        )}
      </p>
      <p
        className={`mt-2 text-sm font-medium ${
          dark ? "text-slate-300" : "text-slate-600"
        }`}
      >
        {stat.label}
      </p>
      {!stat.verified && (
        <p className="mt-2 text-[11px] text-slate-400 italic">
          To be updated by the department
        </p>
      )}
    </div>
  );
}
