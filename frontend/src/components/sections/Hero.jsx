import { motion } from 'framer-motion';
import { typingPhrases, site, socialLinks } from '@/data/portfolio';
import { useTypewriter } from '@/hooks/useTypewriter';
import { Reveal } from '@/components/common/Reveal';
import { socialIcons } from '@/components/icons';
import { FaDownload, FaChevronRight } from '@/components/icons';
import { RiArrowRightUpLine } from 'react-icons/ri';

export function Hero() {
  const typedText = useTypewriter(typingPhrases, {
    typingSpeed: 80,
    deletingSpeed: 50,
    pauseDuration: 2000,
  });

  return (
    <section id="home" className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      <div className="container mx-auto px-6 lg:px-12 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          
          {/* Text Content */}
          <div className="order-2 lg:order-1">
            <Reveal>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-mono uppercase tracking-widest mb-6">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
                </span>
                Available for internships
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <h1 className="text-5xl lg:text-8xl font-black leading-tight mb-4">
                Creative <br />
                <span className="text-gradient">Developer.</span>
              </h1>
            </Reveal>

            <Reveal delay={0.2}>
              <div className="text-xl lg:text-2xl text-text-muted mb-8 max-w-xl font-medium">
                I build <span className="text-text-main font-bold">Scalable Systems</span> & 
                <span className="text-primary italic"> Premium Experiences</span>. 
                <div className="h-8 mt-2">
                  Currently <span className="text-secondary font-mono">{typedText}</span>
                  <span className="inline-block w-1 h-6 bg-primary ml-1 animate-pulse" />
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.3}>
              <div className="flex flex-wrap gap-4 mb-10">
                <motion.a
                  href="#projects"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-8 py-4 bg-primary text-bg-main font-bold rounded-2xl shadow-neon flex items-center gap-2 transition-all"
                >
                  View My Work <FaChevronRight className="text-sm" />
                </motion.a>
                
                <motion.a
                  href={site.resumePath}
                  download
                  whileHover={{ scale: 1.05, borderColor: 'rgb(var(--primary))' }}
                  whileTap={{ scale: 0.95 }}
                  className="px-8 py-4 border border-border bg-surface/50 backdrop-blur-md font-bold rounded-2xl flex items-center gap-2 transition-all"
                >
                  Get Resume <FaDownload className="text-sm" />
                </motion.a>
              </div>
            </Reveal>

            <Reveal delay={0.4}>
              <div className="flex items-center gap-6">
                {socialLinks.map((link, i) => {
                  const Icon = socialIcons[link.icon];
                  return (
                    <motion.a
                      key={link.label}
                      href={link.href}
                      target="_blank"
                      whileHover={{ y: -5, color: 'rgb(var(--primary))' }}
                      className="text-2xl text-text-muted transition-colors"
                    >
                      <Icon />
                    </motion.a>
                  );
                })}
              </div>
            </Reveal>
          </div>

          {/* Visual Content */}
          <div className="order-1 lg:order-2 flex justify-center">
            <Reveal delay={0.2} direction="right">
              <div className="relative group">
                {/* Decorative Elements */}
                <div className="absolute -inset-4 bg-gradient-to-tr from-primary to-secondary opacity-30 blur-2xl group-hover:opacity-50 transition-opacity duration-500 rounded-full" />
                
                <motion.div 
                  animate={{ 
                    rotate: [0, 5, -5, 0],
                    y: [0, -10, 0]
                  }}
                  transition={{ 
                    duration: 10, 
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                  className="relative z-10 w-64 h-64 lg:w-96 lg:h-96 rounded-[3rem] overflow-hidden border-2 border-white/10 premium-glass p-2"
                >
                  <img 
                    src="/avatar.png" 
                    alt="Neetesh Kumar" 
                    className="w-full h-full object-cover rounded-[2.5rem]"
                  />
                  
                  {/* Overlay Info */}
                  <div className="absolute bottom-6 left-6 right-6 p-4 premium-glass rounded-2xl opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 transition-all duration-500">
                    <p className="text-xs font-mono text-primary uppercase">Location</p>
                    <p className="text-sm font-bold">Jalaun, India</p>
                  </div>
                </motion.div>

                {/* Rotating Badge */}
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
                  className="absolute -top-10 -right-10 w-32 h-32 hidden lg:block"
                >
                  <svg viewBox="0 0 100 100" className="w-full h-full">
                    <path
                      id="circlePath"
                      d="M 50, 50 m -37, 0 a 37,37 0 1,1 74,0 a 37,37 0 1,1 -74,0"
                      fill="none"
                    />
                    <text className="text-[10px] font-mono fill-primary uppercase tracking-widest">
                      <textPath xlinkHref="#circlePath">
                        Java Full Stack • React Developer • CS Student •
                      </textPath>
                    </text>
                  </svg>
                </motion.div>
              </div>
            </Reveal>
          </div>

        </div>
      </div>
      
      {/* Scroll Down Indicator */}
      <motion.div 
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 hidden lg:block"
      >
        <div className="w-6 h-10 border-2 border-border rounded-full flex justify-center p-1">
          <div className="w-1 h-2 bg-primary rounded-full" />
        </div>
      </motion.div>
    </section>
  );
}


