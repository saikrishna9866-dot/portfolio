import React from 'react';
import { motion } from 'framer-motion';

const About = () => {
  return (
    <section id="about" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold font-satoshi mb-4">
            About <span className="text-neon-blue">Me</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-neon-blue to-electric-purple mx-auto rounded-full"></div>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="glass-card p-8 md:p-10 rounded-3xl relative overflow-hidden group"
          >
            {/* Glow effect behind card */}
            <div className="absolute -top-20 -left-20 w-40 h-40 bg-neon-blue/20 rounded-full blur-[50px] group-hover:bg-neon-blue/30 transition-colors duration-500"></div>
            
            <h3 className="text-2xl font-bold mb-6 flex items-center gap-3">
              <span className="text-neon-blue">{"</>"}</span>
              Professional Summary
            </h3>
            
            <p className="text-gray-300 leading-relaxed text-lg mb-6">
              Passionate Artificial Intelligence and Machine Learning engineering student with a strong interest in GEN AI, Web Development, and real-world intelligent systems. 
            </p>
            <p className="text-gray-300 leading-relaxed text-lg">
              Skilled in Python, SQL, C, HTML, Java, and modern web technologies. Focused on building impactful digital experiences using AI-powered workflows and scalable applications. Strong analytical thinker, fast learner, and technology enthusiast dedicated to innovation and continuous growth.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="grid grid-cols-2 gap-4"
          >
            {[
              { label: 'Degree', value: 'B.Tech CSE (AI)', icon: '🎓' },
              { label: 'College', value: 'Pragati Engineering', icon: '🏛️' },
              { label: 'CGPA', value: '7.8', icon: '📈' },
              { label: 'Location', value: 'Andhra Pradesh, India', icon: '📍' },
            ].map((stat, index) => (
              <div 
                key={index} 
                className="glass-card p-6 rounded-2xl hover:-translate-y-2 transition-transform duration-300 border border-white/5 hover:border-neon-blue/30 relative overflow-hidden group"
              >
                <div className="absolute -right-4 -top-4 text-4xl opacity-10 group-hover:opacity-20 transition-opacity transform rotate-12">{stat.icon}</div>
                <div className="text-2xl mb-2">{stat.icon}</div>
                <div className="text-sm text-gray-400 font-medium mb-1">{stat.label}</div>
                <div className="text-lg font-bold text-white">{stat.value}</div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
