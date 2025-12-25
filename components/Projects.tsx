
import React from 'react';
import { ShoppingCart, Users, Briefcase, Boxes, Gamepad2, ArrowUpRight } from 'lucide-react';
import { PROJECTS, CONTACT_INFO } from '../constants';
import ScrollReveal from './ScrollReveal';

const IconMap: Record<string, React.ElementType> = {
  ShoppingCart,
  Users,
  Briefcase,
  Boxes,
  Gamepad2
};

const Projects: React.FC = () => {
  return (
    <section id="projects" className="py-24 bg-neutral-900/30 scroll-mt-24">
      <div className="max-w-7xl mx-auto px-6">
        <ScrollReveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
            <div>
              <h2 className="text-3xl font-semibold text-white tracking-tight mb-4">Selected Work</h2>
              <p className="text-lg text-neutral-400 font-light max-w-xl">
                A curated list of deployed applications focusing on business automation and digital entertainment.
              </p>
            </div>
            <a href={CONTACT_INFO.github} target="_blank" rel="noopener noreferrer" className="text-white hover:text-neutral-300 flex items-center gap-2 border-b border-white/20 pb-1 text-sm font-medium transition-colors group/gh">
              Check GitHub Profile <ArrowUpRight className="w-4 h-4 group-hover/gh:translate-x-0.5 group-hover/gh:-translate-y-0.5 transition-transform" />
            </a>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {PROJECTS.map((project, idx) => {
            const IconComponent = IconMap[project.icon];
            const isLarge = project.id === 'neon-oroborus';
            return (
              <ScrollReveal key={project.id} delay={idx * 0.1} className={isLarge ? 'md:col-span-2 lg:col-span-2' : ''}>
                <div 
                  className={`group relative bg-neutral-950 border border-white/5 rounded-2xl overflow-hidden hover:border-white/20 hover:-translate-y-2 hover:shadow-2xl hover:shadow-black/50 transition-all duration-500 h-full`}
                >
                  <div className={`h-48 bg-gradient-to-br ${project.gradient} flex items-center justify-center relative overflow-hidden`}>
                    <div className="absolute inset-0 bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                    {IconComponent && <IconComponent className="w-12 h-12 opacity-80 group-hover:scale-125 group-hover:rotate-6 transition-all duration-700 relative z-10" />}
                  </div>
                  <div className="p-8">
                    <div className="flex justify-between items-start mb-4">
                      <h3 className="text-xl font-medium text-white tracking-tight group-hover:text-amber-200/90 transition-colors duration-300">{project.title}</h3>
                      <span className="text-xs font-medium bg-white/5 text-neutral-400 px-2 py-1 rounded border border-white/5 group-hover:border-white/10 transition-colors">{project.tag}</span>
                    </div>
                    <p className="text-base text-neutral-400 font-light mb-6 line-clamp-2 group-hover:text-neutral-300 transition-colors">
                      {project.description}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {project.technologies.map((tech, tIdx) => (
                        <span key={tIdx} className="text-[10px] uppercase tracking-wider text-neutral-500 border border-white/10 px-2 py-1 rounded bg-white/[0.02] group-hover:text-neutral-400 group-hover:border-white/20 transition-all">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Projects;
