import { GlassCard } from '@/components/common/GlassCard';
import { Reveal } from '@/components/common/Reveal';
import { githubStats } from '@/data/portfolio';

const cards = [
  {
    title: 'GitHub Streak',
    src: githubStats.streak,
    className: 'aspect-[16/6]',
  },
  {
    title: 'Contribution Graph',
    src: githubStats.graph,
    className: 'aspect-[16/8]',
  },
  {
    title: 'Top Languages',
    src: githubStats.languages,
    className: 'aspect-[16/7]',
  },
];

export function GitHubStats() {
  return (
    <div className="grid gap-5">
      {cards.map((card, index) => (
        <Reveal key={card.title} delay={index * 0.05}>
          <GlassCard className="p-4 sm:p-5">
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.32em] text-cyan-300/80">{card.title}</p>
            <div className={`overflow-hidden rounded-2xl border border-theme surface ${card.className}`}>
              <img
                src={card.src}
                alt={card.title}
                loading="lazy"
                className="h-full w-full object-cover object-center"
              />
            </div>
          </GlassCard>
        </Reveal>
      ))}
    </div>
  );
}

