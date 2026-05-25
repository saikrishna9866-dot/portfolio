import React from 'react';

const Footer = () => {
  return (
    <footer className="relative py-8 border-t border-white/5 overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1/2 h-px bg-gradient-to-r from-transparent via-neon-blue to-transparent opacity-50"></div>
      
      <div className="max-w-7xl mx-auto px-6 text-center">
        <a href="#home" className="text-xl font-bold font-satoshi tracking-tighter inline-block mb-4">
          Sai <span className="text-electric-purple">Krishna</span>
        </a>
        <p className="text-gray-500 text-sm">
          © {new Date().getFullYear()} Saikrishna Tadi. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
