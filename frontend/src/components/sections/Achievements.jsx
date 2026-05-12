import { achievements } from '@/data/portfolio';
import { achievementIcons, FaGithub, FaChevronRight } from '@/components/icons';
import { Badge } from '@/components/common/Badge';
import { GlassCard } from '@/components/common/GlassCard';
import { Reveal } from '@/components/common/Reveal';
import { SectionHeading } from '@/components/common/SectionHeading';
import { GitHubStats } from './GitHubStats';

export function Achievements() {
  return (
    <section id="achievements" data-nav-section className="section-gap">
      <div className="section-shell">
        <SectionHeading
          eyebrow="Achievements"
          title="Recognized performance and GitHub momentum"
          description="A focused look at competitive wins and developer activity that supports the engineering story."
        />

        <div className="mt-12 grid gap-6 xl:grid-cols-[0.88fr_1.12fr]">
          <Reveal>
            <GlassCard className="relative overflow-hidden p-6 sm:p-8">
              <div className="absolute inset-0 hero-grid opacity-20" />
              <div className="relative">
                <Badge tone="amber">Highlight</Badge>
                {achievements.map((achievement) => {
                  const Icon = achievementIcons[achievement.icon];
                  return (
                    <div key={achievement.title} className="mt-6">
                      <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-amber-400/20 via-cyan-400/10 to-violet-500/15 text-amber-300 shadow-glow">
                        <Icon className="text-3xl" />
                      </div>
                      <p className="mt-6 font-display text-3xl font-semibold text-theme">{achievement.title}</p>
                      <p className="mt-3 text-lg leading-8 text-muted">{achievement.detail}</p>
                    </div>
                  );
                })}

                <div className="mt-8 rounded-3xl border border-theme surface p-5">
                  <div className="flex items-center gap-3 text-sm text-muted">
                    <FaChevronRight className="text-cyan-300" />
                    Competitive problem solving and collaborative delivery
                  </div>
                </div>
              </div>
            </GlassCard>
          </Reveal>

          <div className="grid gap-6">
            <Reveal delay={0.05}>
              <GlassCard className="p-6 sm:p-8">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <Badge tone="cyan">GitHub Stats</Badge>
                    <p className="mt-4 font-display text-2xl font-semibold text-theme">Live activity from neeteshdixit</p>
                    <p className="mt-2 max-w-2xl text-sm leading-7 text-muted">
                      GitHub streak, contribution graph, and language breakdown for a quick snapshot of coding momentum.
                    </p>
                  </div>
                  <FaGithub className="hidden text-4xl text-cyan-300/80 md:block" />
                </div>
              </GlassCard>
            </Reveal>

            <GitHubStats />
          </div>
        </div>
      </div>
    </section>
  );
}

