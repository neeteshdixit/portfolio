const toneClasses = {
  neutral: 'border-white/10 bg-white/5 text-slate-200',
  cyan: 'border-cyan-400/20 bg-cyan-400/10 text-cyan-100',
  blue: 'border-blue-400/20 bg-blue-400/10 text-blue-100',
  violet: 'border-violet-400/20 bg-violet-400/10 text-violet-100',
  emerald: 'border-emerald-400/20 bg-emerald-400/10 text-emerald-100',
  rose: 'border-rose-400/20 bg-rose-400/10 text-rose-100',
  amber: 'border-amber-400/20 bg-amber-400/10 text-amber-100',
};

export function Badge({ children, tone = 'neutral', className = '' }) {
  return (
    <span
      className={`inline-flex items-center rounded-full border px-3 py-1 text-[0.72rem] font-medium uppercase tracking-[0.18em] ${toneClasses[tone] ?? toneClasses.neutral} ${className}`.trim()}
    >
      {children}
    </span>
  );
}

