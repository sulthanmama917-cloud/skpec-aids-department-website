import type { FacultyMember } from "@/data/content";
import { Icon } from "./Icon";

export function FacultyCard({ member }: { member: FacultyMember }) {
  return (
    <article className="card-glow flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <div className="flex items-center gap-4">
        {member.photo ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={member.photo}
            alt={`Portrait of ${member.name}`}
            className="size-16 rounded-full object-cover"
          />
        ) : (
          <span
            className="grid size-16 shrink-0 place-items-center rounded-full bg-gradient-to-br from-electric-500/15 to-neon-purple/15 text-electric-600"
            aria-hidden="true"
          >
            <Icon name="users" className="size-7" />
          </span>
        )}
        <div className="min-w-0">
          <h3 className="truncate font-display text-lg font-semibold text-navy-900">
            {member.name}
          </h3>
          <p className="text-sm font-medium text-electric-600">
            {member.designation}
          </p>
        </div>
      </div>

      <dl className="mt-4 space-y-2 text-sm">
        <div>
          <dt className="font-medium text-slate-500">Qualification</dt>
          <dd className="text-slate-700">{member.qualification}</dd>
        </div>
        <div>
          <dt className="font-medium text-slate-500">Specialization</dt>
          <dd className="mt-1 flex flex-wrap gap-1.5">
            {member.specialization.map((s) => (
              <span
                key={s}
                className="rounded-full bg-electric-500/10 px-2.5 py-0.5 text-xs font-medium text-electric-600"
              >
                {s}
              </span>
            ))}
          </dd>
        </div>
        <div>
          <dt className="font-medium text-slate-500">Email</dt>
          <dd className="text-slate-700">{member.email}</dd>
        </div>
        {member.publications && (
          <div>
            <dt className="font-medium text-slate-500">Publications</dt>
            <dd className="text-slate-700">{member.publications}</dd>
          </div>
        )}
      </dl>

      <div className="mt-auto flex items-center gap-3 pt-5">
        {member.linkedin && (
          <a
            href={member.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`LinkedIn profile of ${member.name}`}
            className="text-slate-400 transition-colors hover:text-electric-500"
          >
            <Icon name="linkedin" className="size-5" />
          </a>
        )}
        <span className="ml-auto text-xs text-slate-400 italic">
          {member.isPlaceholder ? "Profile pending — editable placeholder" : "View profile"}
        </span>
      </div>
    </article>
  );
}
