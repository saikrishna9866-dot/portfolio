import React from 'react';
import { motion } from 'framer-motion';

const skillCategories = [
  {
    title: 'Programming Languages',
    skills: [
      { name: 'Python', percentage: 85 },
      { name: 'Java', percentage: 60 },
      { name: 'C', percentage: 50 }
    ],
    color: 'from-blue-500 to-cyan-400'
  },
  {
    title: 'Web Development',
    skills: [
      { name: 'HTML', percentage: 80 },
      { name: 'CSS', percentage: 50 },
      { name: 'JavaScript', percentage: 50 },
      { name: 'Node.js', percentage: 50 }
    ],
    color: 'from-purple-500 to-pink-500'
  },
  {
    title: 'AI & ML',
    skills: [
      { name: 'Machine Learning', percentage: 25 },
      { name: 'NLP', percentage: 20 },
      { name: 'Prompt Engineering', percentage: 95 },
      { name: 'GEN AI', percentage: 0 }
    ],
    color: 'from-green-400 to-emerald-600'
  },
  {
    title: 'Tools & Technologies',
    skills: [
      { name: 'Git & GitHub', percentage: 70 },
      { name: 'OpenAI APIs', percentage: 70 },
      { name: 'Gemini APIs', percentage: 70 },
      { name: 'SQL/NoSQL', percentage: 85 }
    ],
    color: 'from-orange-500 to-amber-400'
  }
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

const itemVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: { type: 'spring', stiffness: 100 }
  }
};

const Skills = () => {
  return (
    <section id="skills" className="py-24 relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-[500px] bg-electric-purple/5 rounded-[100%] blur-[120px] pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold font-satoshi mb-4">
            Technical <span className="text-electric-purple">Skills</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-electric-purple to-pink-500 mx-auto rounded-full"></div>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {skillCategories.map((category, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="glass-card p-6 rounded-2xl hover:border-white/20 transition-all duration-300 group"
            >
              <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
                <div className={`w-3 h-3 rounded-full bg-gradient-to-r ${category.color}`}></div>
                {category.title}
              </h3>
              
              <motion.div 
                variants={containerVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="flex flex-col gap-3"
              >
                {category.skills.map((skill, sIdx) => (
                  <motion.div 
                    key={sIdx} 
                    variants={itemVariants}
                    className="relative"
                  >
                    <div className="flex justify-between text-sm mb-1 text-gray-300 group-hover:text-white transition-colors">
                      <span>{skill.name}</span>
                      <span className="text-xs text-gray-400 font-medium">{skill.percentage}%</span>
                    </div>
                    <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden">
                      <motion.div 
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.percentage}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, delay: 0.2 + (sIdx * 0.1), ease: "easeOut" }}
                        className={`h-full rounded-full bg-gradient-to-r ${category.color} opacity-70 group-hover:opacity-100 transition-opacity`}
                      />
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
