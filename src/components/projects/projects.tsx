import type { ProjectData } from "../../types/types";

export function ProjectList({ projects }: { projects: ProjectData[] }) {
  if (!projects || projects.length === 0) {
    return (
      <div className="py-8 text-center">
        <p className="text-xs text-slate-500 font-mono">
          No featured projects found.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {projects.map((project) => (
        <article
          key={project?.project_id}
          className="pb-6 border-b border-slate-900/80 last:border-none last:pb-0">
          {/* Title */}
          <h3 className="text-base sm:text-lg font-medium text-slate-200 mb-2">
            {project?.title}
          </h3>

          {/* Description */}
          <p className="text-xs sm:text-sm text-slate-400 leading-relaxed whitespace-pre-line break-words mb-4">
            {project?.description}
          </p>

          {/* Tech Stack Tags */}
          {project.skills && project.skills.length > 0 && (
            <div className="flex flex-wrap gap-2 mb-4">
              {project?.skills.map((skill) => (
                <span
                  key={skill?.skill_id}
                  className="text-[11px] font-mono text-slate-500">
                  #{skill?.skill_name}
                </span>
              ))}
            </div>
          )}

          {/* Bottom Action Links */}
          <div className="flex flex-wrap items-center gap-4 text-xs font-mono pt-1">
            {project?.live_link && (
              <a
                href={project?.live_link}
                target="_blank"
                rel="noreferrer"
                className="text-cyan-400 hover:underline inline-flex items-center gap-1"
                aria-label={`View live app for ${project?.title}`}>
                <span>Live App</span>
                <svg
                  className="w-3 h-3"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
                  />
                </svg>
              </a>
            )}

            {project.see_how_it_works && (
              <a
                href={project?.see_how_it_works}
                target="_blank"
                rel="noreferrer"
                className="text-cyan-400 hover:underline inline-flex items-center gap-1"
                aria-label={`See how ${project?.title} works`}>
                <span>See how it works</span>
                <svg
                  className="w-3 h-3 text-cyan-400"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M14 5l7 7m0 0l-7 7m7-7H3"
                  />
                </svg>
              </a>
            )}

            {project?.repo_link && (
              <a
                href={project.repo_link}
                target="_blank"
                rel="noreferrer"
                className="text-cyan-400 hover:underline inline-flex items-center gap-1"
                aria-label={`View frontend code for ${project?.title}`}>
                <span>Source code</span>
                <svg
                  className="w-3 h-3 text-cyan-400"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
                  />
                </svg>
              </a>
            )}

            {project?.backend_repo && (
              <a
                href={project?.backend_repo}
                target="_blank"
                rel="noreferrer"
                className="text-cyan-400 hover:underline inline-flex items-center gap-1"
                aria-label={`View backend code for ${project?.title}`}>
                <span>Backend Repo</span>
                <svg
                  className="w-3 h-3 text-cyan-400"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
                  />
                </svg>
              </a>
            )}
          </div>
        </article>
      ))}
    </div>
  );
}
