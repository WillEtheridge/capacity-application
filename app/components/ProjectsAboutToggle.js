'use client';

import { useState, useEffect } from 'react';
import Projects from './Projects';
import About from './About';

export default function ProjectsAboutToggle() {
  const [activeSection, setActiveSection] = useState('projects');
  const [isTransitioning, setIsTransitioning] = useState(false);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyPress = (e) => {
      if (isTransitioning) return;
      
      if (e.key === 'ArrowLeft' && activeSection === 'about') {
        handleSectionChange('projects');
      } else if (e.key === 'ArrowRight' && activeSection === 'projects') {
        handleSectionChange('about');
      }
    };

    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [activeSection, isTransitioning]);

  const handleSectionChange = (newSection) => {
    if (newSection === activeSection || isTransitioning) return;
    
    setIsTransitioning(true);
    
    // Wait for exit animation
    setTimeout(() => {
      setActiveSection(newSection);
    }, 300);
    
    // End transition after enter animation
    setTimeout(() => {
      setIsTransitioning(false);
    }, 600);
  };

  return (
    <div className="relative">
      {/* Toggle Controls */}
      <div className="text-center mb-12">
        <div className="glass-morphism-subtle p-2 inline-flex rounded-full">
          <button
            onClick={() => handleSectionChange('projects')}
            disabled={isTransitioning}
            className={`relative px-8 py-4 rounded-full font-semibold text-lg transition-all duration-300 ${
              activeSection === 'projects'
                ? 'bg-gradient-to-r from-cyan-500 to-purple-500 text-white shadow-lg scale-105'
                : 'text-slate-700 hover:text-slate-900 hover:bg-white/20'
            }`}
          >
            <span className="relative z-10">My Projects</span>
            {activeSection === 'projects' && (
              <div className="absolute inset-0 bg-gradient-to-r from-cyan-500 to-purple-500 rounded-full animate-pulse opacity-20"></div>
            )}
          </button>
          
          <button
            onClick={() => handleSectionChange('about')}
            disabled={isTransitioning}
            className={`relative px-8 py-4 rounded-full font-semibold text-lg transition-all duration-300 ${
              activeSection === 'about'
                ? 'bg-gradient-to-r from-orange-500 to-pink-500 text-white shadow-lg scale-105'
                : 'text-slate-700 hover:text-slate-900 hover:bg-white/20'
            }`}
          >
            <span className="relative z-10">About Me</span>
            {activeSection === 'about' && (
              <div className="absolute inset-0 bg-gradient-to-r from-orange-500 to-pink-500 rounded-full animate-pulse opacity-20"></div>
            )}
          </button>
        </div>
        
        {/* Progress indicator */}
        <div className="flex justify-center mt-6">
          <div className="flex gap-2">
            <div className={`w-3 h-3 rounded-full transition-all duration-300 ${
              activeSection === 'projects' ? 'bg-cyan-500 scale-125' : 'bg-slate-300'
            }`}></div>
            <div className={`w-3 h-3 rounded-full transition-all duration-300 ${
              activeSection === 'about' ? 'bg-orange-500 scale-125' : 'bg-slate-300'
            }`}></div>
          </div>
        </div>
      </div>

      {/* Content Container */}
      <div className="relative">
        {/* Projects Section */}
        <div className={`transition-all duration-500 ease-in-out ${
          activeSection === 'projects'
            ? 'opacity-100 translate-x-0 scale-100 relative'
            : 'opacity-0 -translate-x-full scale-95 absolute inset-0 pointer-events-none'
        }`}>
          <div className={`transform transition-all duration-700 delay-150 ${
            activeSection === 'projects' && !isTransitioning
              ? 'translate-y-0 opacity-100'
              : 'translate-y-8 opacity-0'
          }`}>
            <Projects />
          </div>
        </div>

        {/* About Section */}
        <div className={`transition-all duration-500 ease-in-out ${
          activeSection === 'about'
            ? 'opacity-100 translate-x-0 scale-100 relative'
            : 'opacity-0 translate-x-full scale-95 absolute inset-0 pointer-events-none'
        }`}>
          <div className={`transform transition-all duration-700 delay-150 ${
            activeSection === 'about' && !isTransitioning
              ? 'translate-y-0 opacity-100'
              : 'translate-y-8 opacity-0'
          }`}>
            <About />
          </div>
        </div>

      </div>

      {/* Section indicator */}
      <div className="fixed bottom-8 right-8 z-40">
        <div className="glass-morphism-subtle p-3 rounded-full">
          <div className={`w-4 h-4 rounded-full transition-all duration-300 ${
            activeSection === 'projects' 
              ? 'bg-gradient-to-r from-cyan-500 to-purple-500' 
              : 'bg-gradient-to-r from-orange-500 to-pink-500'
          }`}></div>
        </div>
      </div>

      {/* Keyboard navigation hint - hidden on mobile and tablet */}
      <div className="fixed bottom-8 left-8 z-40 hidden lg:block">
        <div className="glass-morphism-subtle p-3 rounded-lg">
          <p className="text-xs text-slate-600 font-medium">
            Use ← → arrow keys to navigate
          </p>
        </div>
      </div>
    </div>
  );
}