import React from 'react';
import { motion } from 'framer-motion';
import { FaBriefcase } from 'react-icons/fa';

const experiences = [
  {
    role: "AWS AIML Virtual Internship",
    company: "EduSkills",
    date: "Recent",
    description: "Completed virtual internship focusing on AWS Artificial Intelligence and Machine Learning services, developing practical skills in cloud-based AI solutions.",
    color: "from-orange-400 to-amber-600"
  },
  {
    role: "Google Android Developer Virtual Internship",
    company: "EduSkills",
    date: "Past",
    description: "Gained hands-on experience in Android application development, learning modern practices and building mobile applications.",
    color: "from-green-400 to-emerald-600"
  }
];

const Experience = () => {
  return (
    <section id="experience" className="py-24 relative overflow-hidden">
      <div className="max-w-4xl mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold font-satoshi mb-4">
            Professional <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-amber-400">Experience</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-orange-400 to-amber-400 mx-auto rounded-full"></div>
        </motion.div>

        <div className="relative">
          {/* Timeline Line */}
          <div className="absolute left-0 md:left-1/2 transform md:-translate-x-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-orange-500/50 via-amber-500/20 to-transparent"></div>

          <div className="space-y-12">
            {experiences.map((exp, index) => (
              <div key={index} className={`relative flex flex-col md:flex-row items-center ${index % 2 === 0 ? 'md:flex-row-reverse' : ''}`}>
                
                {/* Timeline Dot */}
                <div className="absolute left-[-8px] md:left-1/2 transform md:-translate-x-1/2 w-4 h-4 rounded-full bg-dark-navy border-2 border-orange-400 z-10 shadow-[0_0_10px_rgba(251,146,60,0.5)]"></div>
                
                {/* Content */}
                <motion.div 
                  initial={{ opacity: 0, x: index % 2 === 0 ? 50 : -50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                  className={`w-full md:w-1/2 pl-8 md:pl-0 ${index % 2 === 0 ? 'md:pl-12' : 'md:pr-12'} mb-8 md:mb-0`}
                >
                  <div className="glass-card p-6 md:p-8 rounded-2xl hover:border-orange-500/30 transition-colors group relative overflow-hidden">
                    <div className={`absolute top-0 left-0 w-full h-1 bg-gradient-to-r ${exp.color} opacity-50 group-hover:opacity-100 transition-opacity`}></div>
                    
                    <div className="flex items-center gap-3 mb-2 text-orange-400">
                      <FaBriefcase size={18} />
                      <span className="text-sm font-semibold tracking-wider uppercase">{exp.date}</span>
                    </div>
                    
                    <h3 className="text-xl md:text-2xl font-bold text-white mb-1">{exp.role}</h3>
                    <h4 className="text-lg text-gray-400 font-medium mb-4">{exp.company}</h4>
                    
                    <p className="text-gray-300 leading-relaxed text-sm">
                      {exp.description}
                    </p>
                  </div>
                </motion.div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
