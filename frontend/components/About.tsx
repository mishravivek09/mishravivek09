
import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Award, MapPin } from 'lucide-react';
import { PORTFOLIO_DATA } from '../constants';

export const About: React.FC = () => {
  const { about, education, certifications, personal_info } = PORTFOLIO_DATA;

  return (
    <section id="about" className="py-24 px-6 md:px-24 relative">
      <div className="container mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="grid md:grid-cols-2 gap-16 items-center"
        >
          <div>
            <h2 className="text-4xl md:text-5xl font-bold mb-8">About <span className="text-blue-500">Me</span></h2>
            <p className="text-lg text-gray-400 leading-relaxed mb-6">
              {about.summary}
            </p>
            <p className="text-lg text-gray-400 leading-relaxed mb-8">
              {about.career_objective}
            </p>
            
            <div className="flex items-center gap-2 text-gray-500 mb-8">
              <MapPin size={18} />
              <span>{personal_info.location}</span>
            </div>

            <div className="grid grid-cols-2 gap-6">
              <div className="glass p-6 rounded-2xl">
                <h3 className="text-3xl font-bold text-blue-400 mb-1">2+</h3>
                <p className="text-sm text-gray-500 uppercase tracking-wider">Years Experience</p>
              </div>
              <div className="glass p-6 rounded-2xl">
                <h3 className="text-3xl font-bold text-purple-400 mb-1">10+</h3>
                <p className="text-sm text-gray-500 uppercase tracking-wider">Projects Built</p>
              </div>
            </div>
          </div>

          <div className="space-y-8">
            <h3 className="text-2xl font-bold flex items-center gap-3">
              <GraduationCap className="text-blue-500" /> Education
            </h3>
            <div className="space-y-6">
              {education.map((edu, idx) => (
                <div key={idx} className="relative pl-8 border-l border-white/10">
                  <div className="absolute left-[-5px] top-0 w-[10px] h-[10px] rounded-full bg-blue-500" />
                  <h4 className="text-xl font-semibold">{edu.degree}</h4>
                  <p className="text-blue-400">{edu.institution}</p>
                  <p className="text-sm text-gray-500">{edu.duration} | {edu.location}</p>
                </div>
              ))}
            </div>

            <h3 className="text-2xl font-bold flex items-center gap-3 pt-4">
              <Award className="text-purple-500" /> Certifications
            </h3>
            <div className="space-y-4">
              {certifications.map((cert, idx) => (
                <div key={idx} className="glass p-4 rounded-xl flex justify-between items-center">
                  <div>
                    <h4 className="font-medium">{cert.title}</h4>
                    <p className="text-sm text-gray-500">{cert.issuer}</p>
                  </div>
                  <span className="text-xs text-gray-600">{cert.location}</span>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
