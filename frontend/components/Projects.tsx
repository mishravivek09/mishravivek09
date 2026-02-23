
import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, ArrowRight } from 'lucide-react';
import { PORTFOLIO_DATA } from '../constants';

const ProjectCard = ({ project, index }: { project: any, index: number }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
      whileHover={{ y: -10 }}
      className="group relative glass rounded-3xl overflow-hidden flex flex-col h-full"
    >
      <div className="h-64 relative overflow-hidden">
        <img 
          src={project.image} 
          alt={project.name}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-gray-900/20 to-transparent opacity-60 group-hover:opacity-40 transition-opacity" />
        
        <div className="absolute top-4 right-4">
          <a 
            href={project.url} 
            target="_blank" 
            rel="noopener noreferrer" 
            className="p-3 glass rounded-full hover:bg-white/20 transition-all text-white"
          >
            <ExternalLink size={20} />
          </a>
        </div>
      </div>

      <div className="p-8 flex flex-col flex-grow">
        <div className="flex justify-between items-start mb-4">
          <h3 className="text-2xl font-bold group-hover:text-blue-400 transition-colors">{project.name}</h3>
        </div>
        
        <p className="text-gray-400 mb-6 line-clamp-3">
          {project.description}
        </p>

        <div className="flex flex-wrap gap-2 mb-8">
          {project.tech_stack.slice(0, 5).map((tech: string) => (
            <span key={tech} className="text-[10px] uppercase tracking-widest px-3 py-1 rounded-full bg-white/5 text-gray-300 border border-white/5">
              {tech}
            </span>
          ))}
        </div>

        <div className="mt-auto pt-6 border-t border-white/5">
          <ul className="space-y-2">
            {project.highlights.slice(0, 2).map((highlight: string, i: number) => (
              <li key={i} className="text-sm text-gray-500 flex gap-2">
                <span className="text-blue-500">•</span> {highlight}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </motion.div>
  );
};

export const Projects: React.FC = () => {
  return (
    <section id="projects" className="py-24 px-6 md:px-24 bg-black/20">
      <div className="container mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div>
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Featured <span className="text-purple-500">Projects</span></h2>
            <p className="text-gray-400 max-w-xl">
              A selection of my recent work, focusing on scalable backend architectures and modern frontend experiences.
            </p>
          </div>
          <a href="#" className="text-blue-400 font-medium flex items-center gap-2 hover:underline">
            View all projects <ArrowRight size={16} />
          </a>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-8">
          {PORTFOLIO_DATA.projects.map((project, idx) => (
            <ProjectCard key={project.name} project={project} index={idx} />
          ))}
        </div>
      </div>
    </section>
  );
};
