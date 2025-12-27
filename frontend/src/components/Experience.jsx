import React from 'react';
import { portfolioData } from '../mock';

const Experience = () => {
  return (
    <section id="experience" className="py-24 px-6 md:px-12 bg-gray-50">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-5xl md:text-6xl font-light mb-16 tracking-tight">Experience</h2>
        <div className="space-y-12">
          {portfolioData.experience.map((exp) => (
            <div key={exp.id} className="border-l-2 border-black pl-8 relative">
              <div className="absolute w-4 h-4 bg-black rounded-full -left-[9px] top-2"></div>
              <div className="flex flex-col md:flex-row md:justify-between md:items-start mb-4">
                <div>
                  <h3 className="text-2xl font-light mb-2">{exp.role}</h3>
                  <p className="text-lg text-gray-600 mb-2">{exp.company}</p>
                </div>
                <p className="text-sm text-gray-500 md:text-right">{exp.duration}</p>
              </div>
              <p className="text-base text-gray-700 leading-relaxed mb-4">
                {exp.description}
              </p>
              <div className="flex flex-wrap gap-2">
                {exp.technologies.map((tech, index) => (
                  <span
                    key={index}
                    className="text-xs px-3 py-1 bg-white border border-black uppercase tracking-wider"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
