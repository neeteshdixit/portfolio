import { navigation, socialLinks, site } from '@/data/portfolio';
import { socialIcons } from '@/components/icons';
import { motion } from 'framer-motion';

export function Footer() {
  return (
    <footer className="py-20 relative overflow-hidden border-t border-white/5">
      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col lg:flex-row justify-between items-start gap-12 mb-20">
          <div className="max-w-md">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center text-bg-main font-black text-xl">
                NK
              </div>
              <span className="text-2xl font-black">{site.name}</span>
            </div>
            <p className="text-text-muted leading-relaxed">
              Crafting high-end digital experiences with a focus on performance, scalability, and premium aesthetics.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-12 lg:gap-24">
            <div className="space-y-4">
              <h4 className="text-xs font-mono text-text-muted uppercase tracking-[0.3em]">Navigation</h4>
              <ul className="space-y-2">
                {navigation.map((item) => (
                  <li key={item.href}>
                    <a href={item.href} className="text-sm font-bold hover:text-primary transition-colors">{item.label}</a>
                  </li>
                ))}
              </ul>
            </div>
            <div className="space-y-4">
              <h4 className="text-xs font-mono text-text-muted uppercase tracking-[0.3em]">Socials</h4>
              <ul className="space-y-2">
                {socialLinks.map((link) => (
                  <li key={link.label}>
                    <a href={link.href} target="_blank" className="text-sm font-bold hover:text-primary transition-colors">{link.label}</a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center pt-8 border-t border-white/5 gap-6">
          <p className="text-xs font-mono text-text-muted uppercase tracking-widest">
            © 2026 {site.name}. All Rights Reserved.
          </p>
          <div className="flex items-center gap-2">
            <span className="text-xs font-mono text-text-muted uppercase tracking-widest">Built with</span>
            <div className="flex gap-2">
              {['React', 'Tailwind', 'Framer'].map(tech => (
                <span key={tech} className="px-2 py-1 bg-surface border border-border rounded text-[10px] font-black uppercase tracking-tighter text-primary">
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
      
      {/* Decorative Gradient */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[80%] h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent" />
    </footer>
  );
}

