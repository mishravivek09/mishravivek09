
import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, ChevronDown } from 'lucide-react';
import { PORTFOLIO_DATA } from '../constants';

export const Hero: React.FC = () => {
  const { personal_info } = PORTFOLIO_DATA;

  return (
    <section className="relative min-h-screen flex flex-col lg:flex-row justify-center items-center px-6 md:px-24 overflow-hidden gap-12">
      <div className="max-w-4xl z-10 flex-1">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span className="inline-block px-4 py-1 rounded-full glass text-blue-400 text-sm font-medium mb-6">
            Available for new opportunities
          </span>
          <h1 className="text-5xl md:text-8xl font-extrabold tracking-tight mb-6 leading-tight">
            I'm <span className="text-gradient">{personal_info.name}</span>
          </h1>
          <h2 className="text-2xl md:text-4xl font-semibold text-gray-400 mb-8">
            {personal_info.title}
          </h2>
          <p className="text-lg md:text-xl text-gray-500 max-w-2xl mb-10 leading-relaxed">
            {personal_info.tagline}
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4">
            <motion.a
              href="#projects"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 bg-blue-600 hover:bg-blue-500 text-white rounded-full font-bold flex items-center justify-center gap-2 transition-all shadow-lg shadow-blue-600/20"
            >
              View My Work <ArrowRight size={20} />
            </motion.a>
            <motion.a
              href="#contact"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 glass hover:bg-white/10 text-white rounded-full font-bold flex items-center justify-center transition-all"
            >
              Contact Me
            </motion.a>
          </div>
        </motion.div>
      </div>

      <motion.div 
        initial={{ opacity: 0, scale: 0.8, rotate: -5 }}
        animate={{ opacity: 1, scale: 1, rotate: 0 }}
        transition={{ duration: 1, ease: "easeOut" }}
        className="relative flex-shrink-0 z-10 hidden lg:block"
      >
        <div className="relative w-80 h-80 md:w-96 md:h-96">
          {/* Decorative 3D Rings */}
          <div className="absolute inset-0 border-2 border-blue-500/20 rounded-full animate-[spin_10s_linear_infinite]" />
          <div className="absolute inset-4 border-2 border-purple-500/20 rounded-full animate-[spin_15s_linear_infinite_reverse]" />
          
          {/* Profile Image Container */}
          <div className="absolute inset-8 rounded-3xl overflow-hidden glass p-2 rotate-3 hover:rotate-0 transition-transform duration-500">
            <img 
              src={personal_info.profileImage} 
              alt={personal_info.name}
              className="w-full h-full object-cover rounded-2xl grayscale hover:grayscale-0 transition-all duration-700"
            />
          </div>
          
          {/* Floating Badge */}
          <motion.div 
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 4, repeat: Infinity }}
            className="absolute -bottom-4 -right-4 glass px-6 py-3 rounded-2xl border border-white/10 shadow-2xl"
          >
            <p className="text-xs text-gray-400 uppercase tracking-widest font-bold">Experience</p>
            <p className="text-xl font-bold text-blue-400">2+ Years</p>
          </motion.div>
        </div>
      </motion.div>

      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-gray-500"
      >
        <span className="text-xs uppercase tracking-widest">Scroll Down</span>
        <ChevronDown className="animate-bounce" />
      </motion.div>
    </section>
  );
};
