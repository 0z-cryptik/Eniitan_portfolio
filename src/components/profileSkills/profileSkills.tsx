import type { Skills } from "../../types/types";

export function MySkills({ skills }: { skills: Skills[] }) {
  if (!skills || skills.length === 0) return null;

  return (
    <div className="space-y-3 pt-6">
      {/* Subtle section label matching the clean aesthetic */}
      <h2 className="text-xs uppercase tracking-wider text-slate-500 font-mono font-medium">
        Technologies & Tools
      </h2>

      {/* Minimal inline list */}
      <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs sm:text-sm font-mono text-slate-400">
        {skills.map((skill) => (
          <span
            key={skill.skill_id}
            className="inline-flex items-center gap-2 hover:text-slate-200 transition-colors">
            <span className="text-slate-600">•</span>
            <span>{skill.skill_name}</span>
          </span>
        ))}
      </div>
    </div>
  );
}
