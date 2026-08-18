import Link from "next/link";
import type { NewsItem } from "@/data/content";
import { Icon } from "./Icon";

export function NewsCard({ item }: { item: NewsItem }) {
  return (
    <article className="card-glow flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <div className="flex items-center justify-between gap-2">
        <span className="rounded-full bg-neon-purple/10 px-2.5 py-0.5 text-xs font-semibold text-neon-purple">
          {item.category}
        </span>
        <time dateTime={item.date} className="text-xs text-slate-500">
          {new Date(item.date).toLocaleDateString("en-IN", {
            day: "numeric",
            month: "short",
            year: "numeric",
          })}
        </time>
      </div>
      <h3 className="mt-3 font-display text-lg font-semibold text-navy-900">
        {item.title}
      </h3>
      <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600">
        {item.summary}
      </p>
      <Link
        href={`/news#${item.id}`}
        className="mt-4 inline-flex w-fit items-center gap-1.5 text-sm font-semibold text-electric-600 hover:text-electric-500"
      >
        Read More <Icon name="arrow" className="size-4" />
      </Link>
    </article>
  );
}
