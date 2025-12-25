
import React from 'react';
import { Layout, Server, Cpu, CheckCircle2 } from 'lucide-react';
import { motion } from 'framer-motion';
import { EXPERTISE } from '../constants';
import ScrollReveal from './ScrollReveal';

const IconMap: Record<string, React.ElementType> = {
  Layout,
  Server,
  Cpu
};

const Expertise: React.FC = () => {
  return (
    <section id="expertise" className="py-24 border-t border-white/5 scroll-mt-24">
      <div className="max-w-7xl mx-auto px-6">
        <ScrollReveal>
          <div className="mb-16">
            <h2 className="text-3xl font-semibold text-white tracking-tight mb-4">Technical Expertise</h2>
            <p className="text-lg text-neutral-400 font-light max-w-2xl">
              Delivering high-performance solutions through a robust and modern technology stack. Specialized in both frontend interactivity and backend scalability.
            </p>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {EXPERTISE.map((item, index) => {
            const IconComponent = IconMap[item.icon];
            return (
              <ScrollReveal key={item.id} delay={index * 0.1}>
                <div 
                  className="glass-panel p-8 rounded-2xl hover:bg-white/5 hover:-translate-y-2 hover:shadow-2xl hover:shadow-neutral-900/50 transition-all duration-500 group border border-white/5"
                >
                  <div className={`w-12 h-12 rounded-lg flex items-center justify-center mb-6 transition-all duration-500 group-hover:scale-110 group-hover:rotate-3 ${item.colorClass}`}>
                    {IconComponent && <IconComponent className="w-6 h-6" />}
                  </div>
                  <h3 className="text-xl font-medium text-white mb-4 tracking-tight group-hover:text-white transition-colors">{item.title}</h3>
                  <ul className="space-y-3 text-base text-neutral-400 font-light">
                    {item.skills.map((skill, idx) => (
                      <li key={idx} className="flex items-center gap-3 group/item">
                        <CheckCircle2 className="w-4 h-4 text-neutral-600 group-hover/item:text-neutral-400 transition-colors" />
                        <span className="group-hover:text-neutral-300 transition-colors">{skill}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Expertise;
