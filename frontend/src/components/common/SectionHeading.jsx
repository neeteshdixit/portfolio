import { motion } from 'framer-motion';
import { Reveal } from './Reveal';

export function SectionHeading({ eyebrow, title, description, align = 'left' }) {
  return (
    <Reveal className={`max-w-3xl ${align === 'center' ? 'mx-auto text-center' : ''}`}>
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.7 }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      >
        {eyebrow ? (
          <p className="text-xs font-semibold uppercase tracking-[0.4em] text-cyan-300/90">
            {eyebrow}
          </p>
        ) : null}
        <h2 className="mt-4 font-display text-3xl font-semibold tracking-tight text-theme sm:text-4xl lg:text-5xl">
          <span className="gradient-text">{title}</span>
        </h2>
        {description ? <p className="mt-4 text-base leading-8 text-muted sm:text-lg">{description}</p> : null}
      </motion.div>
    </Reveal>
  );
}

