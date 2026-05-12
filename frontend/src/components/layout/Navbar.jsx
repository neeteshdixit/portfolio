import { AnimatePresence, motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { navigation, site } from '@/data/portfolio';
import { useActiveSection } from '@/hooks/useActiveSection';
import { ThemeToggle } from './ThemeToggle';
import { FaBars, FaDownload, FaXmark } from '@/components/icons';
import { RiArrowRightUpLine } from 'react-icons/ri';

export function Navbar({ isDark, onToggleTheme }) {
  const [isOpen, setIsOpen] = useState(false);
  const activeSection = useActiveSection(navigation.map((item) => item.href.slice(1)));

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className="fixed top-0 inset-x-0 z-50 flex justify-center p-6 pointer-events-none"
    >
      <div className="flex items-center gap-4 premium-glass px-4 py-2 rounded-2xl pointer-events-auto">
        <a href="#home" className="flex items-center gap-2 group mr-4">
          <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center text-bg-main font-black text-xl group-hover:rotate-12 transition-transform">
            NK
          </div>
          <span className="font-display font-bold text-lg hidden sm:block">Neetesh</span>
        </a>

        <nav className="hidden lg:flex items-center gap-1">
          {navigation.map((item) => {
            const active = activeSection === item.href.slice(1);
            return (
              <a
                key={item.href}
                href={item.href}
                className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                  active 
                    ? 'bg-primary/20 text-primary' 
                    : 'text-text-muted hover:text-text-main hover:bg-surface'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-2 ml-4">
          <ThemeToggle isDark={isDark} onToggle={onToggleTheme} />
          
          <motion.a
            href={site.resumePath}
            download
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="hidden sm:flex items-center gap-2 bg-text-main text-bg-main px-4 py-2 rounded-xl text-sm font-bold"
          >
            Resume <FaDownload className="text-xs" />
          </motion.a>

          <button
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden p-2 text-text-main"
          >
            {isOpen ? <FaXmark /> : <FaBars />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-x-6 top-24 premium-glass p-6 rounded-3xl lg:hidden pointer-events-auto shadow-2xl"
          >
            <div className="flex flex-col gap-4">
              {navigation.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setIsOpen(false)}
                  className="flex items-center justify-between text-lg font-bold p-2"
                >
                  {item.label}
                  <RiArrowRightUpLine />
                </a>
              ))}
              <hr className="border-white/10" />
              <a 
                href={site.resumePath} 
                download 
                className="bg-primary text-bg-main p-4 rounded-2xl text-center font-bold"
              >
                Download Resume
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}


