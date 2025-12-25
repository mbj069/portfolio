
import React from 'react';
import { Send, Github, Linkedin, Twitter, MessageSquare } from 'lucide-react';
import { CONTACT_INFO } from '../constants';
import ScrollReveal from './ScrollReveal';

const Contact: React.FC = () => {
  return (
    <section id="contact" className="py-24 bg-gradient-to-b from-neutral-950 to-neutral-900 border-t border-white/5 scroll-mt-24">
      <div className="max-w-2xl mx-auto px-6 text-center">
        <ScrollReveal>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-sm text-neutral-400 mb-6">
            Let's collaborate
          </div>
          <h2 className="text-4xl md:text-5xl font-semibold tracking-tight text-white mb-6">Ready to build something extraordinary?</h2>
          <p className="text-lg text-neutral-400 font-light mb-10">
            Whether you need a custom SaaS platform or a complete enterprise overhaul, Nexus-Tech Solutions is ready to deliver.
          </p>
        </ScrollReveal>
        
        <ScrollReveal delay={0.2}>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a href={`mailto:${CONTACT_INFO.email}`} className="w-full sm:w-auto inline-flex items-center justify-center gap-3 bg-white text-neutral-950 px-8 py-4 rounded-full text-lg font-medium hover:bg-neutral-200 transition-all shadow-[0_0_20px_rgba(255,255,255,0.3)]">
              <Send className="w-5 h-5" />
              Email Me
            </a>
            <a href={CONTACT_INFO.whatsappLink} target="_blank" rel="noopener noreferrer" className="w-full sm:w-auto inline-flex items-center justify-center gap-3 bg-emerald-600 text-white px-8 py-4 rounded-full text-lg font-medium hover:bg-emerald-500 transition-all shadow-[0_0_20px_rgba(16,185,129,0.3)]">
              <MessageSquare className="w-5 h-5" />
              WhatsApp
            </a>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={0.4}>
          <div className="mt-16 flex justify-center gap-6">
            <a href={CONTACT_INFO.github} target="_blank" rel="noopener noreferrer" className="text-neutral-500 hover:text-white transition-colors">
              <Github className="w-6 h-6" />
            </a>
            <a href={CONTACT_INFO.linkedin} target="_blank" rel="noopener noreferrer" className="text-neutral-500 hover:text-white transition-colors">
              <Linkedin className="w-6 h-6" />
            </a>
            <a href={CONTACT_INFO.twitter} target="_blank" rel="noopener noreferrer" className="text-neutral-500 hover:text-white transition-colors">
              <Twitter className="w-6 h-6" />
            </a>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};

export default Contact;
