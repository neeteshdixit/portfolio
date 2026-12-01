import { motion } from 'framer-motion';
import { aboutSummary, education } from '@/data/portfolio';
import { Reveal } from '@/components/common/Reveal';
import { FaGraduationCap, FaCode, FaRocket } from 'react-icons/fa';

export function About() {
  return (
    <section id="about" className="py-32 relative overflow-hidden">
      <div className="container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-12 gap-12">
          
          {/* Header Area */}
          <div className="lg:col-span-12 mb-12">
            <Reveal>
              <h2 className="text-4xl lg:text-6xl font-black mb-6">About <span className="text-gradient">Myself.</span></h2>
              <div className="h-1 w-24 bg-primary rounded-full mb-8" />
            </Reveal>
          </div>

          {/* Left Side: Summary */}
          <div className="lg:col-span-7">
            <Reveal>
              <div className="premium-glass p-10 rounded-[3rem] border border-white/10 relative overflow-hidden group">
                <div className="absolute top-0 right-0 p-8 text-primary/10 text-8xl font-black select-none group-hover:text-primary/20 transition-colors">
                  "
                </div>
                <p className="text-xl lg:text-2xl leading-relaxed text-text-main font-medium mb-8">
                  {aboutSummary}
                </p>
                
                <div className="grid sm:grid-cols-2 gap-6 mt-12">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary text-xl">
                      <FaCode />
                    </div>
                    <span className="font-bold text-sm uppercase tracking-wider">Clean Code</span>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-secondary/10 flex items-center justify-center text-secondary text-xl">
                      <FaRocket />
                    </div>
                    <span className="font-bold text-sm uppercase tracking-wider">Scalable Design</span>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Right Side: Education & Stats */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <Reveal delay={0.2} direction="right">
              <div className="premium-glass p-8 rounded-[2.5rem] border border-white/10">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-12 h-12 rounded-xl bg-primary flex items-center justify-center text-bg-main text-xl">
                    <FaGraduationCap />
                  </div>
                  <h3 className="text-xl font-bold">Education</h3>
                </div>
                
                <div className="space-y-4">
                  <div>
                    <p className="text-lg font-bold">{education.degree}</p>
                    <p className="text-sm text-text-muted">{education.institution}</p>
                  </div>
                  <div className="flex items-center justify-between p-4 bg-surface rounded-2xl border border-border">
                    <span className="text-sm font-bold uppercase tracking-widest text-text-muted">GPA</span>
                    <span className="text-2xl font-black text-primary">{education.gpa}</span>
                  </div>
                  <p className="text-xs font-mono text-secondary uppercase tracking-[0.2em]">{education.duration}</p>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.3} direction="right">
              <div className="grid grid-cols-2 gap-6">
                <div className="premium-glass p-6 rounded-3xl border border-white/10 text-center">
                  <p className="text-3xl font-black text-primary mb-1">5+</p>
                  <p className="text-[10px] font-mono text-text-muted uppercase tracking-widest">Roles & Internships</p>
                </div>
                <div className="premium-glass p-6 rounded-3xl border border-white/10 text-center">
                  <p className="text-3xl font-black text-secondary mb-1">5+</p>
                  <p className="text-[10px] font-mono text-text-muted uppercase tracking-widest">Live Projects</p>
                </div>
              </div>
            </Reveal>
          </div>

        </div>
      </div>
    </section>
  );
}


