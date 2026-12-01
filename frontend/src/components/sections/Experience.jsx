import { experience } from '@/data/portfolio';
import { experienceIcons } from '@/components/icons';
import { Reveal } from '@/components/common/Reveal';

export function Experience() {
  return (
    <section id="experience" className="py-32 relative">
      <div className="container mx-auto px-6">
        <Reveal>
          <div className="mb-20">
            <h2 className="text-4xl lg:text-6xl font-black mb-6">Career <span className="text-gradient">Journey.</span></h2>
            <p className="text-text-muted text-lg max-w-2xl">
              My journey through frontend development, freelance work, and internships, focusing on building real-world solutions.
            </p>
          </div>
        </Reveal>

        <div className="relative">
          {/* Vertical Line */}
          <div className="absolute left-0 lg:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-primary via-secondary to-transparent opacity-30 lg:-translate-x-1/2" />

          <div className="space-y-12">
            {experience.map((item, index) => {
              const Icon = experienceIcons[item.icon] || experienceIcons.briefcase;
              const isEven = index % 2 === 0;

              return (
                <div key={`${item.company}-${item.role}`} className={`relative flex flex-col lg:flex-row items-center ${isEven ? 'lg:flex-row-reverse' : ''}`}>
                  {/* Timeline Dot */}
                  <div className="absolute left-0 lg:left-1/2 w-4 h-4 bg-primary rounded-full border-4 border-bg-main shadow-neon lg:-translate-x-1/2 z-10" />

                  {/* Spacer for Desktop */}
                  <div className="hidden lg:block lg:w-1/2" />

                  {/* Card */}
                  <div className={`w-full lg:w-1/2 pl-8 lg:pl-0 ${isEven ? 'lg:pr-16' : 'lg:pl-16'}`}>
                    <Reveal direction={isEven ? 'left' : 'right'} delay={index * 0.1}>
                      <div className="premium-glass p-8 rounded-[2.5rem] border border-white/10 hover:border-primary/50 transition-all group">
                        <div className="flex flex-wrap items-start justify-between gap-4 mb-6">
                          <div className="flex items-center gap-4">
                            <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center text-primary text-2xl group-hover:bg-primary group-hover:text-bg-main transition-colors duration-500 shrink-0">
                              <Icon />
                            </div>
                            <div>
                              <h3 className="text-xl font-bold">{item.role}</h3>
                              <p className="text-sm text-primary font-bold">{item.company}</p>
                            </div>
                          </div>

                          {(item.duration || item.type) && (
                            <div className="flex flex-wrap gap-2">
                              {item.type && (
                                <span className="px-3 py-1 rounded-full text-[11px] font-mono uppercase tracking-wider bg-secondary/10 border border-secondary/20 text-secondary">
                                  {item.type}
                                </span>
                              )}
                              {item.duration && (
                                <span className="px-3 py-1 rounded-full text-[11px] font-mono uppercase tracking-wider bg-primary/10 border border-primary/20 text-primary">
                                  {item.duration}
                                </span>
                              )}
                            </div>
                          )}
                        </div>

                        <ul className="space-y-4">
                          {item.bullets.map((bullet, i) => (
                            <li key={i} className="flex gap-3 text-sm text-text-muted leading-relaxed">
                              <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 shrink-0" />
                              {bullet}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </Reveal>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}


