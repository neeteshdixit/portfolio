import { AnimatePresence, motion } from 'framer-motion';
import { useEffect, useMemo, useState } from 'react';
import { LoaderScreen } from '@/components/LoaderScreen';
import { CursorGlow } from '@/components/CursorGlow';
import { Navbar } from '@/components/layout/Navbar';
import { BackgroundVisuals } from '@/components/layout/BackgroundVisuals';
import { Footer } from '@/components/layout/Footer';
import { ScrollToTop } from '@/components/ScrollToTop';
import { useTheme } from '@/hooks/useTheme';
import { site } from '@/data/portfolio';
import { Hero } from '@/components/sections/Hero';
import { About } from '@/components/sections/About';
import { Skills } from '@/components/sections/Skills';
import { Experience } from '@/components/sections/Experience';
import { Projects } from '@/components/sections/Projects';
import { Achievements } from '@/components/sections/Achievements';
import { Contact } from '@/components/sections/Contact';

export default function App() {
  const { isDark, toggleTheme } = useTheme();
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    document.title = `${site.name} | ${site.role}`;
    const timer = window.setTimeout(() => setIsLoading(false), 1400);
    return () => window.clearTimeout(timer);
  }, []);

  const pageVariants = useMemo(
    () => ({
      hidden: { opacity: 0 },
      visible: {
        opacity: 1,
        transition: { staggerChildren: 0.08, delayChildren: 0.04 },
      },
    }),
    [],
  );

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={isLoading ? 'loader' : 'app'}
        initial="hidden"
        animate="visible"
        exit="hidden"
        variants={pageVariants}
        className="relative isolate min-h-screen text-theme"
      >
        <BackgroundVisuals />
        <LoaderScreen visible={isLoading} />

        {!isLoading ? (
          <>
            <CursorGlow />
            <Navbar isDark={isDark} onToggleTheme={toggleTheme} />

            <motion.main
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="relative z-20"
            >
              <Hero />
              <About />
              <Skills />
              <Experience />
              <Projects />
              <Achievements />
              <Contact />
            </motion.main>

            <Footer />
            <ScrollToTop />
          </>
        ) : null}
      </motion.div>
    </AnimatePresence>
  );
}

