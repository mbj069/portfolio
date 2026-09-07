
import React from 'react';
import { ArrowRight, Code2, Database } from 'lucide-react';

const Hero: React.FC = () => {
  const scrollToId = (e: React.MouseEvent, id: string) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;
      window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
    }
  };

  return (
    <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 px-6 max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center overflow-visible">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-amber-600/15 rounded-full blur-[120px] -z-10 pointer-events-none"></div>

      <div className="space-y-8 fade-in-up">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-sm text-neutral-400">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
          Available for Enterprise Consulting
        </div>
        
        <h1 className="text-5xl md:text-7xl font-semibold tracking-tight text-white leading-[1.1]">
          Co-Founder at <br />
          <span className="gradient-text">Nexus-Tech Solutions.</span>
        </h1>
        
        <p className="text-lg md:text-xl text-neutral-400 font-light max-w-lg leading-relaxed">
          Full-Stack Web Developer focused on building scalable SaaS platforms, enterprise dashboards, and custom software architectures.
        </p>

        <div className="flex flex-wrap gap-4 pt-4">
          <a 
            href="#projects" 
            onClick={(e) => scrollToId(e, 'projects')}
            className="group flex items-center gap-2 bg-white text-neutral-950 px-6 py-3 rounded-full text-base font-medium hover:bg-neutral-200 transition-all"
          >
            View Portfolio
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </a>
          <a 
            href="#expertise" 
            onClick={(e) => scrollToId(e, 'expertise')}
            className="flex items-center gap-2 bg-neutral-900 border border-neutral-800 text-white px-6 py-3 rounded-full text-base font-medium hover:bg-neutral-800 transition-all"
          >
            Technical Stack
          </a>
        </div>
      </div>

      <div className="relative fade-in-up lg:h-[600px] flex items-center justify-center lg:justify-end" style={{ animationDelay: '0.2s' }}>
        <div className="relative w-full max-w-md aspect-[3/4] rounded-2xl overflow-hidden border border-white/10 shadow-2xl bg-neutral-900 group">
          <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-transparent to-transparent z-10 opacity-60"></div>
          <img 
            src="https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/bf3e9233-673b-46fd-a75f-058c3a447866_1600w.jpg?w=800&q=80" 
            alt="Muhammad Bin Jamil" 
            className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
          />
          
          <div className="absolute bottom-6 left-6 z-20">
            <p className="text-white font-medium tracking-tight text-lg">Muhammad Bin Jamil</p>
            <p className="text-neutral-400 text-sm">Co-Founder & Lead Engineer</p>
          </div>
        </div>
        
        <div className="absolute -right-12 top-20 w-24 h-24 border border-white/10 rounded-full flex items-center justify-center bg-neutral-950/50 backdrop-blur-sm hidden lg:flex">
          <Code2 className="w-8 h-8 text-neutral-400" />
        </div>
        <div className="absolute -left-6 bottom-40 w-20 h-20 border border-white/10 rounded-full flex items-center justify-center bg-neutral-950/50 backdrop-blur-sm hidden lg:flex">
          <Database className="w-6 h-6 text-neutral-400" />
        </div>
      </div>
    </section>
  );
};

export default Hero;
