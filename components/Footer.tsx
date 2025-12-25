
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="py-8 border-t border-white/5 bg-neutral-950">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-4">
        <p className="text-sm text-neutral-500">© {new Date().getFullYear()} Nexus-Tech Solutions. All rights reserved.</p>
        <p className="text-sm text-neutral-600 font-light">Designed by Muhammad Bin Jamil</p>
      </div>
    </footer>
  );
};

export default Footer;
