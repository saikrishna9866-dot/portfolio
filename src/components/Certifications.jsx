import React from 'react';
import { motion } from 'framer-motion';
import { FaAward } from 'react-icons/fa';

const certifications = [
  "SRUJANA 2026 Hackathon",
  "Generative Art & Animation with Prompt Engineering",
  "AADHRITA HACK24",
  "Web Innovations with Design Thinking and SDGs"
];

const Certifications = () => {
  return (
    <section className="py-20 relative">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold font-satoshi mb-4">
            Licenses & <span className="text-electric-purple">Certifications</span>
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-electric-purple to-pink-500 mx-auto rounded-full"></div>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {certifications.map((cert, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="glass-card p-6 rounded-2xl flex flex-col items-center text-center group hover:-translate-y-2 transition-all duration-300 border border-white/5 hover:border-electric-purple/30"
            >
              <div className="w-16 h-16 rounded-full bg-electric-purple/10 flex items-center justify-center mb-4 text-electric-purple group-hover:scale-110 transition-transform duration-300">
                <FaAward size={32} />
              </div>
              <h3 className="text-lg font-semibold text-gray-200 group-hover:text-white transition-colors">
                {cert}
              </h3>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Certifications;
