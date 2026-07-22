export function Twitter({ twitter }: { twitter: string }) {
  return (
    <div className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-slate-900/60 border border-slate-800 hover:border-slate-700 rounded-lg sm:text-xs text-[8px] transition-colors">
      <svg
        className="w-3.5 h-3.5 text-slate-400 shrink-0"
        fill="currentColor"
        viewBox="0 0 24 24">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>

      <a
        href={twitter}
        target="_blank"
        rel="noreferrer"
        className="text-slate-300 hover:text-cyan-400 truncate max-w-37.5 sm:max-w-50 transition-colors">
        Twitter / X
      </a>
    </div>
  );
}
