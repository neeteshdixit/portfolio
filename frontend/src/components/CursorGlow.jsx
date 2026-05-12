import { motion, useMotionValue, useSpring } from 'framer-motion';
import { useEffect, useState } from 'react';

export function CursorGlow() {
  const [isFinePointer, setIsFinePointer] = useState(false);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const smoothX = useSpring(x, { stiffness: 100, damping: 30 });
  const smoothY = useSpring(y, { stiffness: 100, damping: 30 });

  useEffect(() => {
    const query = window.matchMedia('(pointer: fine)');
    const update = () => setIsFinePointer(query.matches);
    update();
    query.addEventListener?.('change', update);
    return () => query.removeEventListener?.('change', update);
  }, []);

  useEffect(() => {
    if (!isFinePointer) return;

    const handleMove = (e) => {
      x.set(e.clientX - 200);
      y.set(e.clientY - 200);
    };

    window.addEventListener('pointermove', handleMove);
    return () => window.removeEventListener('pointermove', handleMove);
  }, [isFinePointer, x, y]);

  if (!isFinePointer) return null;

  return (
    <motion.div
      className="pointer-events-none fixed inset-0 z-30 overflow-hidden"
      style={{ x: smoothX, y: smoothY }}
    >
      <div className="w-[400px] h-[400px] rounded-full bg-primary/20 blur-[100px] opacity-50 dark:opacity-30 mix-blend-screen" />
    </motion.div>
  );
}


