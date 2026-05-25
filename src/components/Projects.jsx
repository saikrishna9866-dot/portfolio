import React from 'react';
import { motion } from 'framer-motion';
import { FaGithub, FaExternalLinkAlt, FaMagic } from 'react-icons/fa';

const projects = [
  {
    title: 'Fixi-Go',
    description: 'AI-assisted service-based web platform designed to connect users with service providers using intelligent AI-powered workflows.',
    features: ['AI-assisted service recommendations', 'Smart booking system', 'Real-time workflow handling'],
    tech: ['React.js', 'Node.js', 'Firebase', 'AI Integrations'],
    demoUrl: 'https://fixi-go.vercel.app',
    githubUrl: 'https://github.com/saikrishna9866-dot',
    color: 'from-blue-500 to-cyan-400'
  },
  {
    title: 'StudyStack',
    description: 'Smart educational productivity platform helping students improve learning, task management, and academic organization.',
    features: ['Productivity dashboard', 'Study management', 'Task organization', 'Cloud accessibility'],
    tech: ['React.js', 'Firebase', 'JavaScript', 'CSS'],
    demoUrl: 'https://studystack-500ac.web.app',
    githubUrl: 'https://github.com/saikrishna9866-dot',
    color: 'from-purple-500 to-pink-500'
  },
  {
    title: 'SmartSpend AI',
    description: 'AI-powered expense management and budgeting application for intelligent financial tracking and analytics.',
    features: ['Expense tracking', 'AI budgeting insights', 'Financial analytics dashboard'],
    tech: ['React.js', 'Firebase', 'AI Integrations', 'Data Viz'],
    demoUrl: 'https://smartspend-ai-12345.web.app',
    githubUrl: 'https://github.com/saikrishna9866-dot',
    color: 'from-emerald-400 to-teal-500'
  }
];

const Projects = () => {
  return (
    <section id="projects" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold font-satoshi mb-4">
            Featured <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-emerald-400">Projects</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-blue-400 to-emerald-400 mx-auto rounded-full"></div>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8">
          {projects.map((project, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.2 }}
              className="glass-card rounded-3xl overflow-hidden group hover:shadow-[0_0_30px_rgba(255,255,255,0.05)] transition-all duration-500 flex flex-col h-full"
            >
              {/* Project Image Placeholder */}
              <div className="h-48 w-full bg-dark-navy relative overflow-hidden flex items-center justify-center border-b border-white/5">
                <div className={`absolute inset-0 opacity-20 bg-gradient-to-br ${project.color} group-hover:scale-110 group-hover:opacity-30 transition-all duration-500`}></div>
                <div className="absolute inset-0 backdrop-blur-[2px]"></div>
                <h3 className={`text-4xl font-bold font-satoshi text-transparent bg-clip-text bg-gradient-to-br ${project.color} z-10 opacity-50 group-hover:opacity-100 transition-opacity group-hover:scale-110 transform duration-500`}>
                  {project.title.substring(0,2).toUpperCase()}
                </h3>
              </div>

              <div className="p-8 flex flex-col flex-grow relative">
                <div className={`absolute top-0 left-0 w-full h-1 bg-gradient-to-r ${project.color} transform origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-500`}></div>
                
                <h3 className="text-2xl font-bold mb-3 flex items-center gap-2">
                  {project.title}
                  {project.title.includes('AI') && <FaMagic size={18} className="text-yellow-400" />}
                </h3>
                
                <p className="text-gray-400 text-sm mb-6 flex-grow">
                  {project.description}
                </p>
                
                <div className="mb-6">
                  <h4 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">Key Features</h4>
                  <ul className="text-sm text-gray-300 space-y-1">
                    {project.features.map((feature, fIdx) => (
                      <li key={fIdx} className="flex items-start gap-2">
                        <span className={`text-transparent bg-clip-text bg-gradient-to-r ${project.color}`}>•</span>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-wrap gap-2 mb-8">
                  {project.tech.map((tech, tIdx) => (
                    <span 
                      key={tIdx} 
                      className="px-3 py-1 text-xs rounded-full bg-white/5 border border-white/10 text-gray-300 group-hover:border-white/20 transition-colors"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex items-center gap-4 mt-auto">
                  <a 
                    href={project.demoUrl} 
                    target="_blank" 
                    rel="noreferrer"
                    className={`flex-1 py-2.5 rounded-xl bg-gradient-to-r ${project.color} text-dark-navy font-bold flex items-center justify-center gap-2 hover:opacity-90 transition-opacity`}
                  >
                    <FaExternalLinkAlt size={18} />
                    Live Demo
                  </a>
                  <a 
                    href={project.githubUrl} 
                    target="_blank" 
                    rel="noreferrer"
                    className="p-2.5 rounded-xl border border-white/10 hover:bg-white/5 transition-colors flex items-center justify-center"
                    title="Source Code"
                  >
                    <FaGithub size={20} />
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
