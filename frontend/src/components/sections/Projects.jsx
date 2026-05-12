import { AnimatePresence, motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { useMemo, useState } from 'react';
import { projectFilters, projects } from '@/data/portfolio';
import { FaGithub, FaExternalLinkAlt, FaCheckCircle, FaSpinner, FaRocket } from 'react-icons/fa';
import { Reveal } from '@/components/common/Reveal';

function ProjectCard({ project, index }) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x);
  const mouseYSpring = useSpring(y);

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ['10deg', '-10deg']);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ['-10deg', '10deg']);

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    const xPct = mouseX / width - 0.5;
    const yPct = mouseY / height - 0.5;
    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  const images = ['/project1.png', '/project3.png', '/project2.png', '/project1.png', '/project2.png', '/project3.png'];

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        rotateX,
        rotateY,
        transformStyle: 'preserve-3d',
      }}
      className="group relative"
    >
      <div className="premium-glass rounded-[2.5rem] overflow-hidden border border-white/10 group-hover:border-primary/50 transition-all duration-500 h-full flex flex-col relative">
        {/* Animated Glowing Border */}
        <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none">
          <div className="absolute inset-[-2px] bg-gradient-to-r from-primary via-secondary to-primary rounded-[2.5rem] blur-sm animate-glow-slow" />
        </div>

        {/* Image Preview */}
        <div className="relative h-72 overflow-hidden">
          <motion.img 
            src={images[index % images.length]} 
            alt={project.title}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-bg-main via-bg-main/20 to-transparent" />
          
          {/* Status Badge */}
          <div className="absolute top-6 left-6 flex flex-col gap-2">
            <div className={`flex items-center gap-2 px-4 py-2 rounded-full backdrop-blur-xl border ${
              project.status.label === 'Completed' ? 'bg-emerald-500/20 border-emerald-500/50 text-emerald-400' : 'bg-amber-500/20 border-amber-500/50 text-amber-400'
            }`}>
              {project.status.label === 'Completed' ? <FaCheckCircle className="text-xs" /> : <FaSpinner className="text-xs animate-spin" />}
              <span className="text-[10px] font-black uppercase tracking-widest">{project.status.label}</span>
            </div>
            {project.status.isLive && (
              <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-primary/20 border border-primary/50 text-primary animate-pulse shadow-neon-sm">
                <FaRocket className="text-xs" />
                <span className="text-[10px] font-black uppercase tracking-widest">Live & Deployed</span>
              </div>
            )}
          </div>

          {/* Tech Floating Badges */}
          <div className="absolute bottom-6 left-6 flex flex-wrap gap-2">
            {project.tags.slice(0, 3).map(tag => (
              <span key={tag} className="px-3 py-1 bg-white/5 backdrop-blur-md rounded-lg text-[9px] font-bold uppercase tracking-widest text-white border border-white/10">
                {tag}
              </span>
            ))}
          </div>
        </div>

        {/* Content */}
        <div className="p-10 flex-1 flex flex-col relative z-10">
          <h3 className="text-3xl font-black mb-4 group-hover:text-primary transition-colors duration-300">{project.title}</h3>
          
          {/* Status Details */}
          <div className="flex flex-wrap gap-2 mb-6">
            {project.status.details.map((detail, i) => (
              <span key={i} className="text-[10px] font-mono text-text-muted flex items-center gap-1.5 bg-surface/50 px-2 py-1 rounded-md border border-border">
                <span className="w-1 h-1 rounded-full bg-primary/50" /> {detail}
              </span>
            ))}
          </div>

          <p className="text-text-muted mb-8 line-clamp-3 leading-relaxed text-sm">
            {project.summary}
          </p>

          {/* Expand-on-hover Tech Stack */}
          <div className="mt-auto">
            <div className="flex flex-wrap gap-2 mb-8 opacity-60 group-hover:opacity-100 transition-opacity">
              {project.tech.split(',').map(tech => (
                <span key={tech} className="text-[10px] font-mono px-2 py-1 bg-surface rounded-md text-secondary border border-border group-hover:border-primary/20 transition-colors">
                  {tech.trim()}
                </span>
              ))}
            </div>

            {/* Actions */}
            <div className="flex items-center justify-between gap-4 pt-6 border-t border-white/5">
              <div className="flex gap-4">
                <motion.a 
                  whileHover={{ y: -3, color: 'rgb(var(--primary))' }}
                  href={project.links.github} 
                  target="_blank"
                  className="text-2xl text-text-muted transition-colors"
                >
                  <FaGithub />
                </motion.a>
                {project.links.demo !== '#' && (
                  <motion.a 
                    whileHover={{ y: -3, color: 'rgb(var(--primary))' }}
                    href={project.links.demo} 
                    target="_blank"
                    className="text-2xl text-text-muted transition-colors"
                  >
                    <FaExternalLinkAlt className="text-xl" />
                  </motion.a>
                )}
              </div>
              
              <motion.a
                href={project.links.demo !== '#' ? project.links.demo : '#'}
                target="_blank"
                whileHover={{ x: 5 }}
                className={`flex items-center gap-2 text-sm font-bold ${project.links.demo !== '#' ? 'text-primary' : 'text-text-muted cursor-not-allowed'}`}
              >
                {project.links.demo !== '#' ? 'View Live Project' : 'Under Development'} <span className="text-xl">→</span>
              </motion.a>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export function Projects() {
  const [activeFilter, setActiveFilter] = useState('all');

  const filteredProjects = useMemo(() => {
    if (activeFilter === 'all') return projects;
    return projects.filter((p) => p.tags.includes(activeFilter));
  }, [activeFilter]);

  return (
    <section id="projects" className="py-32 relative overflow-hidden">
      {/* Decorative Blobs */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/5 blur-[120px] rounded-full -translate-y-1/2 translate-x-1/2" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-secondary/5 blur-[120px] rounded-full translate-y-1/2 -translate-x-1/2" />

      <div className="container mx-auto px-6 relative z-10">
        <Reveal>
          <div className="mb-20">
            <div className="flex items-center gap-3 mb-6">
              <span className="w-12 h-px bg-primary" />
              <span className="text-xs font-mono text-primary uppercase tracking-[0.4em] font-black">Product Showcase</span>
            </div>
            <h2 className="text-5xl lg:text-7xl font-black mb-8 leading-tight">
              Featured <br /><span className="text-gradient">Innovations.</span>
            </h2>
            <p className="text-text-muted text-xl max-w-2xl leading-relaxed">
              A curated selection of high-performance full-stack applications, 
              scalable systems, and AI-driven solutions.
            </p>
          </div>
        </Reveal>

        {/* Filter Navigation */}
        <Reveal delay={0.1}>
          <div className="flex flex-wrap gap-3 mb-16 p-2 bg-surface/30 backdrop-blur-xl border border-white/5 rounded-[2rem] w-fit">
            {projectFilters.map((filter) => (
              <button
                key={filter.value}
                onClick={() => setActiveFilter(filter.value)}
                className={`px-8 py-3 rounded-full text-sm font-bold transition-all duration-500 ${
                  activeFilter === filter.value 
                    ? 'bg-primary text-bg-main shadow-neon' 
                    : 'text-text-muted hover:text-white hover:bg-white/5'
                }`}
              >
                {filter.label}
              </button>
            ))}
          </div>
        </Reveal>

        {/* Project Grid */}
        <div className="grid lg:grid-cols-2 gap-12">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, index) => (
              <ProjectCard key={project.title} project={project} index={index} />
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}



