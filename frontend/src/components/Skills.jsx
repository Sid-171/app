import React from 'react';
import { portfolioData } from '../mock';

const Skills = () => {
  return (
    <section id="skills" className="py-24 px-6 md:px-12 bg-white">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-5xl md:text-6xl font-light mb-16 tracking-tight">Skills</h2>
        <div className="grid md:grid-cols-2 gap-12">
          {Object.entries(portfolioData.skills).map(([category, skillList]) => (
            <div key={category} className="border-l-2 border-black pl-6">
              <h3 className="text-xl font-light mb-6 tracking-tight">{category}</h3>
              <div className="flex flex-wrap gap-3">
                {skillList.map((skill, index) => (
                  <span
                    key={index}
                    className="px-4 py-2 bg-gray-100 text-sm font-light hover:bg-black hover:text-white transition-all duration-300 cursor-default"
                  >
                    {skill}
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

export default Skills;
