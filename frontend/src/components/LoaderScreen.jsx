import { AnimatePresence, motion } from 'framer-motion';

export function LoaderScreen({ visible }) {
  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ 
            y: '-100%',
            transition: { duration: 1, ease: [0.76, 0, 0.24, 1] }
          }}
          className="fixed inset-0 z-[100] bg-bg-main flex items-center justify-center"
        >
          <div className="relative flex flex-col items-center gap-12">
            {/* Logo Animation */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              className="relative w-32 h-32 flex items-center justify-center"
            >
              <div className="absolute inset-0 rounded-[2.5rem] bg-primary/20 blur-2xl animate-pulse" />
              <div className="w-20 h-20 bg-primary rounded-[2rem] flex items-center justify-center text-bg-main font-black text-4xl shadow-neon">
                NK
              </div>
              
              {/* Spinning Rings */}
              <svg className="absolute inset-0 w-full h-full rotate-[-90deg]">
                <circle
                  cx="64"
                  cy="64"
                  r="60"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  className="text-white/5"
                />
                <motion.circle
                  cx="64"
                  cy="64"
                  r="60"
                  fill="none"
                  stroke="rgb(var(--primary))"
                  strokeWidth="2"
                  strokeDasharray="377"
                  initial={{ strokeDashoffset: 377 }}
                  animate={{ strokeDashoffset: 0 }}
                  transition={{ duration: 1.5, ease: "easeInOut" }}
                />
              </svg>
            </motion.div>

            <div className="text-center">
              <motion.h1 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="text-2xl font-black tracking-widest text-gradient uppercase"
              >
                Neetesh Kumar
              </motion.h1>
              <motion.div 
                initial={{ width: 0 }}
                animate={{ width: '100%' }}
                transition={{ duration: 1.2, ease: "easeInOut" }}
                className="h-px bg-white/10 mt-4 mx-auto"
              />
              <motion.p 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4 }}
                className="text-[10px] font-mono text-text-muted uppercase tracking-[0.4em] mt-4"
              >
                Portfolio Experience 2026
              </motion.p>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

