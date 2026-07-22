export function Email({ email }: { email: string }) {
  return (
    <div className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-slate-900/60 border border-slate-800 hover:border-slate-700 rounded-lg sm:text-xs text-[8px] transition-colors">
      <svg
        className="w-3.5 h-3.5 text-slate-400 shrink-0"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24">
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.8}
          d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 002-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
        />
      </svg>

      <a
        href={`mailto:${email}`}
        className="text-slate-300 hover:text-cyan-400 font-medium transition-colors">
        {email}
      </a>
    </div>
  );
}
