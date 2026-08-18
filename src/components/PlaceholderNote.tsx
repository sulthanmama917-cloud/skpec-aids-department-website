import { PLACEHOLDER_NOTE } from "@/data/content";

interface PlaceholderNoteProps {
  text?: string;
  dark?: boolean;
  className?: string;
}

export function PlaceholderNote({
  text = PLACEHOLDER_NOTE,
  dark = false,
  className = "",
}: PlaceholderNoteProps) {
  return (
    <p
      className={`rounded-lg border border-dashed px-4 py-3 text-sm italic ${
        dark
          ? "border-white/20 bg-white/5 text-slate-400"
          : "border-electric-500/30 bg-electric-500/5 text-slate-500"
      } ${className}`}
    >
      {text}
    </p>
  );
}
