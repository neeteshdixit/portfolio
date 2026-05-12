import { motion } from 'framer-motion';
import { skills } from '@/data/portfolio';
import { skillIcons } from '@/components/icons';
import { Reveal } from '@/components/common/Reveal';

export function Skills() {
  return (
    <section id="skills" className="py-32 relative overflow-hidden">
      <div className="container mx-auto px-6 relative z-10">
        <Reveal>
          <div className="mb-20 text-center">
            <h2 className="text-4xl lg:text-6xl font-black mb-6">Technical <span className="text-gradient">Stack.</span></h2>
            <p className="text-text-muted text-lg max-w-2xl mx-auto">
              My technical arsenal is focused on building scalable, high-performance, and user-centric digital products.
            </p>
          </div>
        </Reveal>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skills.map((skill, index) => {
            const Icon = skillIcons[skill.icon];
            return (
              <Reveal key={skill.category} delay={index * 0.1}>
                <motion.div
                  whileHover={{ y: -10 }}
                  className="premium-glass p-8 rounded-[2.5rem] border border-white/10 hover:border-primary/50 transition-all group"
                >
                  <div className="flex items-center gap-4 mb-6">
                    <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center text-primary text-3xl group-hover:bg-primary group-hover:text-bg-main transition-colors duration-500 shadow-neon">
                      <Icon />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold">{skill.category}</h3>
                      <p className="text-xs text-text-muted uppercase tracking-widest font-mono">Expertise</p>
                    </div>
                  </div>

                  <div className="space-y-6">
                    <div>
                      <div className="flex justify-between mb-2">
                        <span className="text-sm font-bold text-text-muted">Mastery</span>
                        <span className="text-sm font-mono text-primary">{skill.progress}%</span>
                      </div>
                      <div className="h-2 w-full bg-surface rounded-full overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: `${skill.progress}%` }}
                          transition={{ duration: 1.5, ease: "easeOut" }}
                          className="h-full bg-gradient-to-r from-primary to-secondary"
                        />
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-2">
                      {skill.items.map((item) => (
                        <span key={item} className="px-3 py-1 bg-surface border border-border rounded-lg text-xs font-medium hover:border-primary/30 transition-colors">
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

