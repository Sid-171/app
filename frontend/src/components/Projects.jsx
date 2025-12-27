import React, { useState } from 'react';
import { portfolioData } from '../mock';

const Projects = () => {
  const [hoveredId, setHoveredId] = useState(null);

  return (
    <section id="projects" className="py-24 px-6 md:px-12 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-5xl md:text-6xl font-light mb-16 tracking-tight">Projects</h2>
        <div className="grid md:grid-cols-3 gap-12">
          {portfolioData.projects.map((project) => (
            <div
              key={project.id}
              className="group cursor-pointer"
              onMouseEnter={() => setHoveredId(project.id)}
              onMouseLeave={() => setHoveredId(null)}
            >
              <div className="relative overflow-hidden mb-6 bg-black aspect-[4/3]">
                <img
                  src={project.image}
                  alt={project.title}
                  className={`w-full h-full object-cover transition-all duration-500 ${
                    hoveredId === project.id ? 'scale-105 grayscale-0' : 'grayscale'
                  }`}
                />
                <div className="absolute top-4 right-4 bg-white px-3 py-1 text-xs uppercase tracking-wider">
                  {project.category}
                </div>
              </div>
              <h3 className="text-xl font-light mb-3 tracking-tight">{project.title}</h3>
              <p className="text-sm text-gray-500 mb-3">{project.duration}</p>
              {project.institution && (
                <p className="text-sm text-gray-600 mb-3 italic">{project.institution}</p>
              )}
              <p className="text-base text-gray-600 leading-relaxed mb-4">
                {project.description}
              </p>
              <div className="flex flex-wrap gap-2">
                {project.technologies.map((tech, index) => (
                  <span
                    key={index}
                    className="text-xs px-3 py-1 bg-black text-white uppercase tracking-wider"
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

export default Projects;
