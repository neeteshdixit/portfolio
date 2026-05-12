import { motion } from 'framer-motion';
import { FaMoon, FaSun } from '@/components/icons';

export function ThemeToggle({ isDark, onToggle, className = '' }) {
  return (
    <motion.button
      type="button"
      onClick={onToggle}
      whileHover={{ scale: 1.04 }}
      whileTap={{ scale: 0.96 }}
      className={`inline-flex h-11 w-11 items-center justify-center rounded-full border border-theme surface text-theme transition-colors duration-300 ${className}`.trim()}
      aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
    >
      {isDark ? <FaSun className="text-lg text-amber-300" /> : <FaMoon className="text-lg text-slate-700" />}
    </motion.button>
  );
}

