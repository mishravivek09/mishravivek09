
import React from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Projects } from './components/Projects';
import { Skills } from './components/Skills';
import { Contact } from './components/Contact';
import { Scene3D } from './components/Scene3D';

const App: React.FC = () => {
  return (
    <div className="relative min-h-screen">
      <Scene3D />
      <Navbar />
      
      <main>
        <Hero />
        <About />
        <Projects />
        <Skills />
        <Contact />
      </main>

      <footer className="py-12 px-6 border-t border-white/5 text-center text-gray-500">
        <div className="container mx-auto">
          <p className="mb-4">© {new Date().getFullYear()} Vivek Mishra. All rights reserved.</p>
          <div className="flex justify-center gap-6 text-sm">
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
