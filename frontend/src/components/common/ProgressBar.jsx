import { motion, useReducedMotion } from 'framer-motion';

export function ProgressBar({ label, value, delay = 0 }) {
  const reduceMotion = useReducedMotion();

  return (
    <div>
      <div className="mb-2 flex items-center justify-between gap-4">
        <span className="text-sm font-medium text-theme">{label}</span>
        <span className="text-xs font-semibold tracking-[0.2em] text-cyan-300/90">{value}%</span>
      </div>
      <div className="h-2 overflow-hidden rounded-full bg-white/10 dark:bg-white/10">
        <motion.div
          className="h-full rounded-full bg-gradient-to-r from-cyan-400 via-blue-500 to-violet-500"
          initial={reduceMotion ? false : { width: 0 }}
          whileInView={reduceMotion ? undefined : { width: `${value}%` }}
          viewport={{ once: true, amount: 0.7 }}
          transition={{
            duration: 1.1,
            delay,
            ease: [0.22, 1, 0.36, 1],
          }}
        />
      </div>
    </div>
  );
}

