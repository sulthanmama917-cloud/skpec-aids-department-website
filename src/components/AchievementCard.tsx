import type { Achievement } from "@/data/content";
import { Icon } from "./Icon";

export function AchievementCard({ item }: { item: Achievement }) {
  return (
    <article className="card-glow flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <div className="flex items-center justify-between gap-2">
        <span
          className="grid size-10 place-items-center rounded-xl bg-gradient-to-br from-amber-400/20 to-neon-purple/20 text-amber-500"
          aria-hidden="true"
        >
          <Icon name="trophy" className="size-5" />
        </span>
        <span className="rounded-full bg-electric-500/10 px-2.5 py-0.5 text-xs font-semibold text-electric-600">
          {item.category}
        </span>
      </div>
      <h3 className="mt-4 font-display text-lg font-semibold text-navy-900">
        {item.studentName}
      </h3>
      <p className="text-sm font-medium text-slate-500">{item.year}</p>
      <dl className="mt-3 space-y-2 text-sm">
        <div>
          <dt className="font-medium text-slate-500">Competition / Event</dt>
          <dd className="text-slate-700">{item.event}</dd>
        </div>
        <div>
          <dt className="font-medium text-slate-500">Achievement</dt>
          <dd className="text-slate-700">{item.achievement}</dd>
        </div>
      </dl>
      {item.certificateImage && (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={item.certificateImage}
          alt={`Certificate for ${item.studentName}`}
          className="mt-4 h-32 w-full rounded-lg object-cover"
        />
      )}
    </article>
  );
}
