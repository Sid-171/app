import React from 'react';
import { portfolioData } from '../mock';

const Education = () => {
  return (
    <section id="education" className="py-24 px-6 md:px-12 bg-white">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-5xl md:text-6xl font-light mb-16 tracking-tight">Education</h2>
        <div className="space-y-12">
          {portfolioData.education.map((edu) => (
            <div key={edu.id} className="border-l-2 border-black pl-8 relative">
              <div className="absolute w-4 h-4 bg-black rounded-full -left-[9px] top-2"></div>
              <div className="flex flex-col md:flex-row md:justify-between md:items-start mb-3">
                <div>
                  <h3 className="text-2xl font-light mb-2">{edu.degree}</h3>
                  <p className="text-lg text-gray-600 mb-1">{edu.field}</p>
                  <p className="text-base text-gray-500">{edu.institution}</p>
                </div>
                <div className="md:text-right mt-3 md:mt-0">
                  <p className="text-sm text-gray-500">{edu.duration}</p>
                  <p className="text-sm text-gray-700 font-medium mt-1">GPA: {edu.gpa}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Achievements Section */}
        <div className="mt-20">
          <h3 className="text-3xl font-light mb-8 tracking-tight">Achievements</h3>
          <ul className="space-y-4">
            {portfolioData.achievements.map((achievement, index) => (
              <li key={index} className="flex items-start">
                <span className="w-2 h-2 bg-black rounded-full mt-2 mr-4 flex-shrink-0"></span>
                <p className="text-base text-gray-700">{achievement}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};

export default Education;
