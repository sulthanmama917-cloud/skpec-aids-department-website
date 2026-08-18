import type { Laboratory } from "@/data/content";
import { Icon } from "./Icon";

export function LabCard({ lab }: { lab: Laboratory }) {
  return (
    <article className="card-glow flex h-full flex-col rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur">
      <div className="flex items-start justify-between gap-3">
        <span
          className="grid size-11 place-items-center rounded-xl bg-gradient-to-br from-electric-500/25 to-neon-purple/25 text-neon-cyan"
          aria-hidden="true"
        >
          <Icon name="flask" className="size-6" />
        </span>
        <span
          className={`rounded-full px-2.5 py-1 text-[11px] font-semibold tracking-wide uppercase ${
            lab.confirmed
              ? "bg-emerald-500/15 text-emerald-400"
              : "bg-amber-500/15 text-amber-400"
          }`}
        >
          {lab.confirmed ? "Confirmed" : "Pending confirmation"}
        </span>
      </div>
      <h3 className="mt-4 font-display text-xl font-semibold text-white">
        {lab.name}
      </h3>
      <dl className="mt-4 flex-1 space-y-3 text-sm">
        {(
          [
            ["About", lab.description],
            ["Equipment & Software", lab.equipment],
            ["Major Experiments", lab.experiments],
            ["Student Projects", lab.projects],
          ] as const
        ).map(([label, value]) => (
          <div key={label}>
            <dt className="font-medium text-slate-400">{label}</dt>
            <dd className="text-slate-300 italic">{value}</dd>
          </div>
        ))}
      </dl>
      {lab.images.length > 0 && (
        <div className="mt-4 grid grid-cols-3 gap-2">
          {lab.images.map((src, i) => (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              key={i}
              src={src}
              alt={`${lab.name} photo ${i + 1}`}
              className="h-20 w-full rounded-lg object-cover"
            />
          ))}
        </div>
      )}
    </article>
  );
}
