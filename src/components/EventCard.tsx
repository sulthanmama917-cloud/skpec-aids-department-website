import type { Activity } from "@/data/content";
import { Icon } from "./Icon";

export function EventCard({ activity }: { activity: Activity }) {
  return (
    <article className="card-glow flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <div className="flex items-center justify-between gap-2">
        <span className="rounded-full bg-electric-500/10 px-2.5 py-0.5 text-xs font-semibold text-electric-600">
          {activity.category}
        </span>
        <time
          dateTime={activity.date}
          className="inline-flex items-center gap-1.5 text-xs text-slate-500"
        >
          <Icon name="calendar" className="size-3.5" />
          {activity.date}
        </time>
      </div>
      <h3 className="mt-3 font-display text-lg font-semibold text-navy-900">
        {activity.name}
      </h3>
      <p className="mt-1 flex items-center gap-1.5 text-xs text-slate-500">
        <Icon name="pin" className="size-3.5" />
        {activity.location}
      </p>
      <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-600">
        {activity.description}
      </p>
      {activity.photos.length > 0 && (
        <div className="mt-4 grid grid-cols-3 gap-2">
          {activity.photos.map((src, i) => (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              key={i}
              src={src}
              alt={`${activity.name} photo ${i + 1}`}
              className="h-20 w-full rounded-lg object-cover"
            />
          ))}
        </div>
      )}
      {activity.registrationUrl && (
        <a
          href={activity.registrationUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-5 inline-flex w-fit items-center gap-1.5 rounded-lg bg-electric-500 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-electric-600"
        >
          Register <Icon name="arrow" className="size-3.5" />
        </a>
      )}
    </article>
  );
}
