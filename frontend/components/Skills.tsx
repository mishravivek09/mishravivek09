
import React from 'react';
import { motion } from 'framer-motion';
import { PORTFOLIO_DATA } from '../constants';
import { Code2, Database, Cloud, Terminal, Cpu, Globe } from 'lucide-react';

const SkillCategory = ({ title, skills, icon: Icon, color }: { title: string, skills: string[], icon: any, color: string }) => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      className="glass p-8 rounded-3xl relative overflow-hidden group"
    >
      <div className={`absolute top-0 right-0 w-32 h-32 -mr-16 -mt-16 rounded-full opacity-10 group-hover:opacity-20 transition-opacity duration-500 ${color}`} />
      
      <div className="flex items-center gap-4 mb-8">
        <div className={`p-3 rounded-2xl bg-white/5 ${color.replace('bg-', 'text-')}`}>
          <Icon size={24} />
        </div>
        <h3 className="text-xl font-bold">{title}</h3>
      </div>

      <div className="flex flex-wrap gap-3">
        {skills.map((skill) => (
          <span 
            key={skill} 
            className="px-4 py-2 rounded-xl bg-white/5 text-sm text-gray-300 border border-white/5 hover:border-white/20 hover:bg-white/10 transition-all cursor-default"
          >
            {skill}
          </span>
        ))}
      </div>
    </motion.div>
  );
};

export const Skills: React.FC = () => {
  const { skills } = PORTFOLIO_DATA;

  return (
    <section id="skills" className="py-24 px-6 md:px-24">
      <div className="container mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Technical <span className="text-blue-500">Stack</span></h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            My expertise spans across the entire development lifecycle, from robust backend systems to intuitive user interfaces.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          <SkillCategory title="Backend" skills={skills.backend} icon={Code2} color="bg-blue-500" />
          <SkillCategory title="Frontend" skills={skills.frontend} icon={Globe} color="bg-purple-500" />
          <SkillCategory title="Database" skills={skills.database} icon={Database} color="bg-green-500" />
          <SkillCategory title="Cloud & DevOps" skills={skills.cloud_and_devops} icon={Cloud} color="bg-orange-500" />
          <SkillCategory title="Tools" skills={skills.tools_and_platforms} icon={Terminal} color="bg-pink-500" />
          <SkillCategory title="Concepts" skills={skills.concepts} icon={Cpu} color="bg-yellow-500" />
        </div>
      </div>
    </section>
  );
};
