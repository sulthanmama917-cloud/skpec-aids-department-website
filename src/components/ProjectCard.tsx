import type { StudentProject } from "@/data/content";
import { Icon } from "./Icon";

export function ProjectCard({ project }: { project: StudentProject }) {
  return (
    <article className="card-glow flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
      {project.image ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={project.image}
          alt={`${project.title} preview`}
          className="h-40 w-full object-cover"
        />
      ) : (
        <div
          className="flex h-40 w-full items-center justify-center bg-gradient-to-br from-navy-800 via-navy-700 to-electric-600 bg-ai-grid"
          aria-hidden="true"
        >
          <Icon name="chip" className="size-12 text-neon-cyan/70" />
        </div>
      )}
      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-center justify-between gap-2">
          <span className="rounded-full bg-neon-indigo/10 px-2.5 py-0.5 text-xs font-semibold text-neon-indigo">
            {project.category}
          </span>
          {project.isPlaceholder && (
            <span className="text-[11px] text-slate-400 italic">
              Editable placeholder
            </span>
          )}
        </div>
        <h3 className="mt-3 font-display text-lg font-semibold text-navy-900">
          {project.title}
        </h3>
        <dl className="mt-3 space-y-2 text-sm">
          <div>
            <dt className="font-medium text-slate-500">Students</dt>
            <dd className="text-slate-700">{project.students}</dd>
          </div>
          <div>
            <dt className="font-medium text-slate-500">Mentor</dt>
            <dd className="text-slate-700">{project.mentor}</dd>
          </div>
          <div>
            <dt className="font-medium text-slate-500">Problem</dt>
            <dd className="text-slate-700">{project.problem}</dd>
          </div>
          <div>
            <dt className="font-medium text-slate-500">Solution</dt>
            <dd className="text-slate-700">{project.solution}</dd>
          </div>
        </dl>
        <div className="mt-3 flex flex-wrap gap-1.5">
          {project.technologies.map((t) => (
            <span
              key={t}
              className="rounded-md bg-slate-100 px-2 py-0.5 text-xs text-slate-600"
            >
              {t}
            </span>
          ))}
        </div>
        <div className="mt-auto flex gap-3 pt-5">
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-semibold text-slate-700 transition-colors hover:border-electric-500 hover:text-electric-600"
            >
              <Icon name="github" className="size-4" /> GitHub
            </a>
          )}
          {project.demo && (
            <a
              href={project.demo}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg bg-electric-500 px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-electric-600"
            >
              <Icon name="external" className="size-4" /> Live Demo
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
