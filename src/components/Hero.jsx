import React from 'react';
import { motion } from 'framer-motion';
import { FaGithub, FaLinkedin, FaFileAlt } from 'react-icons/fa';

const Hero = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Background Animated Blobs */}
      <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-electric-purple/20 rounded-full mix-blend-screen filter blur-[100px] animate-blob" />
      <div className="absolute top-1/3 right-1/4 w-96 h-96 bg-neon-blue/20 rounded-full mix-blend-screen filter blur-[100px] animate-blob animation-delay-2000" />
      <div className="absolute bottom-1/4 left-1/3 w-80 h-80 bg-indigo-500/20 rounded-full mix-blend-screen filter blur-[100px] animate-blob animation-delay-4000" />

      <div className="max-w-7xl mx-auto px-6 z-10 grid lg:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="inline-block px-4 py-1.5 rounded-full border border-neon-blue/30 bg-neon-blue/5 text-neon-blue font-medium text-sm mb-6"
          >
            AI & ML Engineer • Full Stack Developer
          </motion.div>
          
          <h1 className="text-5xl md:text-7xl font-bold font-satoshi leading-tight mb-6">
            Hi, I'm <br />
            <span className="gradient-text glow-text">Saikrishna Tadi</span>
          </h1>
          
          <p className="text-lg md:text-xl text-gray-400 mb-8 max-w-lg leading-relaxed">
            Passionate AI & ML Engineer and Full Stack Developer building intelligent and impactful digital experiences.
          </p>
          
          <div className="flex flex-wrap items-center gap-4">
            <a href="#contact" className="px-6 py-3 rounded-xl bg-neon-blue text-dark-navy font-bold hover:bg-neon-blue/90 hover:shadow-[0_0_20px_rgba(0,217,255,0.4)] transition-all duration-300 transform hover:-translate-y-1">
              Contact Me
            </a>
            <a href="/resume.html" target="_blank" rel="noreferrer" className="px-6 py-3 rounded-xl border border-white/20 glass-card hover:border-white/40 hover:bg-white/10 transition-all duration-300 flex items-center gap-2 transform hover:-translate-y-1">
              <FaFileAlt size={18} />
              View Resume
            </a>
            <div className="flex items-center gap-3 ml-2">
              <a href="https://github.com/saikrishna9866-dot" target="_blank" rel="noreferrer" className="p-3 rounded-full border border-white/10 glass-card hover:text-neon-blue hover:border-neon-blue/50 transition-all duration-300">
                <FaGithub size={20} />
              </a>
              <a href="https://www.linkedin.com/in/sai-krishna-tadi-b2966932a/" target="_blank" rel="noreferrer" className="p-3 rounded-full border border-white/10 glass-card hover:text-neon-blue hover:border-neon-blue/50 transition-all duration-300">
                <FaLinkedin size={20} />
              </a>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="relative lg:h-[600px] flex items-center justify-center"
        >
          {/* Abstract Hero Visual instead of traditional image */}
          <div className="relative w-full max-w-md aspect-square">
            <div className="absolute inset-0 rounded-full border-[1px] border-neon-blue/30 border-dashed animate-spin-slow"></div>
            <div className="absolute inset-4 rounded-full border-[1px] border-electric-purple/40 border-dotted animate-spin-reverse-slow"></div>
            <div className="absolute inset-8 rounded-full glass-card flex items-center justify-center overflow-hidden shadow-[0_0_50px_rgba(123,97,255,0.2)]">
              <div className="w-full h-full bg-gradient-to-br from-neon-blue/20 to-electric-purple/20 flex items-center justify-center">
                 <h2 className="text-8xl font-bold font-satoshi text-white/50 blur-[2px]">ST</h2>
              </div>
            </div>
            
            {/* Floating Tech Icons */}
            <motion.div 
              animate={{ y: [0, -15, 0] }} 
              transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
              className="absolute top-10 right-10 p-3 glass-card rounded-xl text-neon-blue shadow-[0_0_15px_rgba(0,217,255,0.3)]"
            >
              <span className="font-bold">AI/ML</span>
            </motion.div>
            <motion.div 
              animate={{ y: [0, 20, 0] }} 
              transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
              className="absolute bottom-20 left-4 p-3 glass-card rounded-xl text-electric-purple shadow-[0_0_15px_rgba(123,97,255,0.3)]"
            >
              <span className="font-bold">React</span>
            </motion.div>
             <motion.div 
              animate={{ y: [0, -10, 0] }} 
              transition={{ repeat: Infinity, duration: 3.5, ease: "easeInOut" }}
              className="absolute top-1/2 -right-4 p-3 glass-card rounded-xl text-white shadow-[0_0_15px_rgba(255,255,255,0.2)]"
            >
              <span className="font-bold">Python</span>
            </motion.div>
          </div>
        </motion.div>
      </div>

      {/* Scroll Down Indicator */}
      <motion.div 
        animate={{ y: [0, 10, 0] }} 
        transition={{ repeat: Infinity, duration: 1.5 }}
        className="absolute bottom-10 left-1/2 transform -translate-x-1/2 flex flex-col items-center gap-2 text-gray-500"
      >
        <span className="text-xs tracking-widest uppercase">Scroll</span>
        <div className="w-[1px] h-12 bg-gradient-to-b from-gray-500 to-transparent"></div>
      </motion.div>
    </section>
  );
};

export default Hero;
