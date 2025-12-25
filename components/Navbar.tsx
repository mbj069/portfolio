
import React, { useState, useEffect } from 'react';
import { Mail, Menu, X } from 'lucide-react';
import { CONTACT_INFO } from '../constants';

const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      const offset = 80; // Height of the fixed navbar
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
    setIsMenuOpen(false);
  };

  return (
    <nav className={`fixed top-0 w-full z-50 border-b transition-all duration-300 ${isScrolled ? 'border-white/10 bg-neutral-950/90 backdrop-blur-lg py-3' : 'border-transparent bg-transparent py-5'}`}>
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        <a href="#" onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); }} className="text-lg font-medium tracking-tight text-white flex items-center gap-2">
          <div className="w-8 h-8 bg-neutral-100 rounded-lg flex items-center justify-center text-neutral-950 font-bold text-sm">M</div>
          <span className="opacity-90">Muhammad Bin Jamil</span>
        </a>

        {/* Desktop Menu */}
        <div className="hidden md:flex gap-8 text-sm font-medium">
          <a href="#expertise" onClick={(e) => scrollToSection(e, 'expertise')} className="hover:text-white text-neutral-400 transition-colors">Expertise</a>
          <a href="#projects" onClick={(e) => scrollToSection(e, 'projects')} className="hover:text-white text-neutral-400 transition-colors">Projects</a>
          <a href="#about" onClick={(e) => scrollToSection(e, 'about')} className="hover:text-white text-neutral-400 transition-colors">About</a>
          <a href="#contact" onClick={(e) => scrollToSection(e, 'contact')} className="hover:text-white text-neutral-400 transition-colors">Contact</a>
        </div>

        <div className="flex items-center gap-4">
          <a href={`mailto:${CONTACT_INFO.email}`} className="hidden md:flex items-center gap-2 text-sm font-medium bg-white/10 hover:bg-white/15 px-4 py-2 rounded-full text-white transition-all border border-white/5">
            <Mail className="w-4 h-4" />
            <span>Get in touch</span>
          </a>
          
          <button className="md:hidden text-white" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-neutral-950 border-b border-white/10 px-6 py-8 flex flex-col gap-6 animate-fade-in">
          <a href="#expertise" onClick={(e) => scrollToSection(e, 'expertise')} className="text-lg font-medium">Expertise</a>
          <a href="#projects" onClick={(e) => scrollToSection(e, 'projects')} className="text-lg font-medium">Projects</a>
          <a href="#about" onClick={(e) => scrollToSection(e, 'about')} className="text-lg font-medium">About</a>
          <a href="#contact" onClick={(e) => scrollToSection(e, 'contact')} className="text-lg font-medium">Contact</a>
          <a href={`mailto:${CONTACT_INFO.email}`} className="flex items-center justify-center gap-2 bg-white text-neutral-950 px-6 py-3 rounded-full font-medium">
            <Mail className="w-4 h-4" />
            Contact Me
          </a>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
