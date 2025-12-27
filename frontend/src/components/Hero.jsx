import React from 'react';
import { portfolioData } from '../mock';

const Hero = () => {
  return (
    <section className="min-h-screen flex items-center justify-center px-6 md:px-12 relative overflow-hidden">
      {/* Animated Background Element */}
      <div className="absolute inset-0 flex items-center justify-center opacity-5">
        <div className="animate-spin-slow">
          <img 
            src="https://images.unsplash.com/photo-1697577418970-95d99b5a55cf?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDQ2MzR8MHwxfHNlYXJjaHwxfHxhcnRpZmljaWFsJTIwaW50ZWxsaWdlbmNlfGVufDB8fHx8MTc2NjgxNjIxNHww&ixlib=rb-4.1.0&q=85" 
            alt="AI Background" 
            className="w-[600px] h-[600px] object-contain"
          />
        </div>
      </div>
      
      <div className="relative z-10 max-w-5xl mx-auto text-center">
        <h1 className="text-7xl md:text-9xl font-light tracking-tight mb-6 animate-fade-in" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
          {portfolioData.personal.name}
        </h1>
        <p className="text-2xl md:text-3xl text-gray-600 font-light mb-8 animate-fade-in-delay">
          {portfolioData.personal.title}
        </p>
        <p className="text-lg md:text-xl text-gray-500 max-w-3xl mx-auto font-light leading-relaxed animate-fade-in-delay-2">
          {portfolioData.personal.tagline}
        </p>
      </div>
    </section>
  );
};

export default Hero;
