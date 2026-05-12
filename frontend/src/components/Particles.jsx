import { motion } from 'framer-motion';

const particles = [
  { left: '8%', top: '14%', size: 6, delay: 0, duration: 11 },
  { left: '18%', top: '72%', size: 4, delay: 0.6, duration: 13 },
  { left: '28%', top: '24%', size: 5, delay: 1.1, duration: 10 },
  { left: '42%', top: '12%', size: 3, delay: 0.2, duration: 12 },
  { left: '55%', top: '80%', size: 5, delay: 0.9, duration: 14 },
  { left: '62%', top: '18%', size: 4, delay: 0.4, duration: 11 },
  { left: '70%', top: '38%', size: 6, delay: 1.4, duration: 12 },
  { left: '76%', top: '74%', size: 4, delay: 0.3, duration: 13 },
  { left: '84%', top: '22%', size: 5, delay: 0.7, duration: 10 },
  { left: '92%', top: '58%', size: 3, delay: 1.2, duration: 11 },
  { left: '12%', top: '44%', size: 4, delay: 1.6, duration: 12 },
  { left: '36%', top: '64%', size: 6, delay: 1.1, duration: 15 },
];

export function Particles() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      <div className="absolute inset-0 hero-grid opacity-[0.18]" />
      <div className="absolute inset-0 bg-noise opacity-20 mix-blend-soft-light" />

      <motion.div
        aria-hidden="true"
        className="bg-orb absolute left-[-8rem] top-[-8rem] h-80 w-80 rounded-full bg-cyan-500/30 animate-float-slow"
      />
      <motion.div
        aria-hidden="true"
        className="bg-orb absolute right-[-5rem] top-[18rem] h-96 w-96 rounded-full bg-violet-500/25 animate-float-medium"
      />
      <motion.div
        aria-hidden="true"
        className="bg-orb absolute bottom-[-7rem] left-[22%] h-80 w-80 rounded-full bg-blue-500/20 animate-float-fast"
      />

      {particles.map((particle) => (
        <motion.span
          key={`${particle.left}-${particle.top}`}
          aria-hidden="true"
          className="absolute rounded-full bg-cyan-200/70 shadow-[0_0_18px_rgba(34,211,238,0.55)]"
          style={{
            left: particle.left,
            top: particle.top,
            width: particle.size,
            height: particle.size,
          }}
          animate={{
            y: [0, -16, 0],
            x: [0, 8, 0],
            opacity: [0.2, 0.75, 0.2],
            scale: [1, 1.35, 1],
          }}
          transition={{
            duration: particle.duration,
            delay: particle.delay,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      ))}
    </div>
  );
}

