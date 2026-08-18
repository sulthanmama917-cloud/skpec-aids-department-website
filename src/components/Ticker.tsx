import { announcements } from "@/data/content";

export function Ticker() {
  if (announcements.length === 0) return null;
  const items = [...announcements, ...announcements];
  return (
    <div
      className="overflow-hidden border-b border-white/10 bg-navy-900/80"
      role="marquee"
      aria-label="Department announcements"
    >
      <div className="animate-ticker flex w-max items-center gap-8 px-4 py-2">
        {items.map((text, i) => (
          <span
            key={i}
            className="flex items-center gap-3 text-xs whitespace-nowrap text-slate-300 sm:text-sm"
          >
            <span
              className="inline-block size-1.5 rounded-full bg-neon-cyan"
              aria-hidden="true"
            />
            {text}
          </span>
        ))}
      </div>
    </div>
  );
}
