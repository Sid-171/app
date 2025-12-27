import React from 'react';
import { portfolioData } from '../mock';

const About = () => {
  return (
    <section id="about" className="py-24 px-6 md:px-12 bg-white">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-5xl md:text-6xl font-light mb-16 tracking-tight">About</h2>
        <div className="grid md:grid-cols-2 gap-12">
          <div>
            <p className="text-lg text-gray-700 leading-relaxed mb-6">
              {portfolioData.personal.summary}
            </p>
          </div>
          <div className="space-y-4">
            <div className="border-l-2 border-black pl-6">
              <h3 className="text-sm uppercase tracking-wider text-gray-500 mb-2">Location</h3>
              <p className="text-lg font-light">{portfolioData.personal.location}</p>
            </div>
            <div className="border-l-2 border-black pl-6">
              <h3 className="text-sm uppercase tracking-wider text-gray-500 mb-2">Email</h3>
              <a href={`mailto:${portfolioData.personal.email}`} className="text-lg font-light hover:text-gray-600 transition-colors">
                {portfolioData.personal.email}
              </a>
            </div>
            <div className="border-l-2 border-black pl-6">
              <h3 className="text-sm uppercase tracking-wider text-gray-500 mb-2">LinkedIn</h3>
              <a 
                href={portfolioData.personal.linkedin} 
                target="_blank" 
                rel="noopener noreferrer" 
                className="text-lg font-light hover:text-gray-600 transition-colors"
              >
                View Profile
              </a>
            </div>
            <div className="border-l-2 border-black pl-6">
              <h3 className="text-sm uppercase tracking-wider text-gray-500 mb-2">GitHub</h3>
              <a 
                href={portfolioData.personal.github} 
                target="_blank" 
                rel="noopener noreferrer" 
                className="text-lg font-light hover:text-gray-600 transition-colors"
              >
                View Projects
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
