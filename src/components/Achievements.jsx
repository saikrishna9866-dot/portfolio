import React from 'react';
import { motion } from 'framer-motion';
import { FaTrophy, FaUsers, FaStar } from 'react-icons/fa';

const achievements = [
  {
    title: "Class Leader",
    description: "Demonstrated strong leadership and organizational skills by managing class responsibilities and fostering a collaborative environment.",
    icon: FaUsers,
    color: "text-neon-blue",
    bg: "bg-neon-blue/10"
  },
  {
    title: "Technical Event Coordinator",
    description: "Successfully coordinated 'Strides', a major technical event, ensuring smooth execution and high participant engagement.",
    icon: FaStar,
    color: "text-electric-purple",
    bg: "bg-electric-purple/10"
  }
];

const Achievements = () => {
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
          <h2 className="text-3xl md:text-4xl font-bold font-satoshi mb-4 flex items-center justify-center gap-3">
            <FaTrophy className="text-yellow-400" size={36} />
            Key <span className="text-neon-blue">Achievements</span>
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-neon-blue to-cyan-400 mx-auto rounded-full"></div>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {achievements.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
              className="glass-card p-8 rounded-3xl relative overflow-hidden group"
            >
              <div className={`absolute -right-10 -top-10 w-32 h-32 rounded-full ${item.bg} blur-2xl group-hover:scale-150 transition-transform duration-700`}></div>
              
              <div className={`w-14 h-14 rounded-2xl ${item.bg} ${item.color} flex items-center justify-center mb-6 relative z-10`}>
                <item.icon size={28} />
              </div>
              
              <h3 className="text-xl font-bold mb-3 text-white relative z-10">{item.title}</h3>
              <p className="text-gray-400 leading-relaxed relative z-10">{item.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Achievements;
