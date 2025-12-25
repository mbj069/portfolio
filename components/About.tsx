
import React from 'react';
import ScrollReveal from './ScrollReveal';

const About: React.FC = () => {
  return (
    <section id="about" className="py-24 border-t border-white/5 scroll-mt-24">
      <div className="max-w-4xl mx-auto px-6 text-center">
        <ScrollReveal>
          <h2 className="text-3xl font-semibold text-white tracking-tight mb-8">About The Founder</h2>
        </ScrollReveal>
        
        <ScrollReveal delay={0.2}>
          <div className="glass-panel rounded-3xl p-10 md:p-14 text-left shadow-2xl">
            <p className="text-lg md:text-xl text-neutral-300 leading-relaxed font-light mb-8">
              I am <strong className="text-white font-medium">Muhammad Bin Jamil</strong>, the Founder of Nexus-Tech Solutions. My journey is defined by a passion for creating digital infrastructure that drives business growth.
            </p>
            <p className="text-lg md:text-xl text-neutral-400 leading-relaxed font-light mb-10">
              With deep expertise in <span className="text-neutral-200">React, Node.js, and modern REST APIs</span>, I don't just write code; I engineer ecosystems. Whether it is a SaaS platform, a complex HRM system, or an MVP for a startup, my focus remains unyieldingly on performance, security, and scalability.
            </p>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 pt-8 border-t border-white/5">
              <div>
                <div className="text-3xl font-semibold text-white mb-1">5+</div>
                <div className="text-sm text-neutral-500">Major Projects</div>
              </div>
              <div>
                <div className="text-3xl font-semibold text-white mb-1">100%</div>
                <div className="text-sm text-neutral-500">Commitment</div>
              </div>
              <div>
                <div className="text-3xl font-semibold text-white mb-1">24/7</div>
                <div className="text-sm text-neutral-500">Support</div>
              </div>
              <div>
                <div className="text-3xl font-semibold text-white mb-1">Full</div>
                <div className="text-sm text-neutral-500">Stack Mastery</div>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};

export default About;
