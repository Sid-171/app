import React from 'react';
import { portfolioData } from '../mock';
import { Mail, Linkedin, MapPin, Github } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer id="contact" className="bg-black text-white py-16 px-6 md:px-12">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 mb-12">
          <div>
            <h2 className="text-4xl md:text-5xl font-light mb-6 tracking-tight">
              Let's Work Together
            </h2>
            <p className="text-gray-400 text-lg font-light">
              Open to opportunities in AI/ML Engineering, Full-Stack Development, and Research positions.
            </p>
          </div>
          <div className="space-y-6">
            <div className="flex items-start space-x-4">
              <Mail className="w-5 h-5 mt-1 flex-shrink-0" />
              <div>
                <p className="text-sm text-gray-400 mb-1">Email</p>
                <a
                  href={`mailto:${portfolioData.personal.email}`}
                  className="text-lg hover:text-gray-300 transition-colors"
                >
                  {portfolioData.personal.email}
                </a>
              </div>
            </div>
            <div className="flex items-start space-x-4">
              <Linkedin className="w-5 h-5 mt-1 flex-shrink-0" />
              <div>
                <p className="text-sm text-gray-400 mb-1">LinkedIn</p>
                <a
                  href={portfolioData.personal.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-lg hover:text-gray-300 transition-colors"
                >
                  Connect with me
                </a>
              </div>
            </div>
            <div className="flex items-start space-x-4">
              <Github className="w-5 h-5 mt-1 flex-shrink-0" />
              <div>
                <p className="text-sm text-gray-400 mb-1">GitHub</p>
                <a
                  href={portfolioData.personal.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-lg hover:text-gray-300 transition-colors"
                >
                  View Projects
                </a>
              </div>
            </div>
            <div className="flex items-start space-x-4">
              <MapPin className="w-5 h-5 mt-1 flex-shrink-0" />
              <div>
                <p className="text-sm text-gray-400 mb-1">Location</p>
                <p className="text-lg">{portfolioData.personal.location}</p>
              </div>
            </div>
          </div>
        </div>
        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-sm text-gray-500 font-light">
            © {currentYear} {portfolioData.personal.name}. All rights reserved.
          </p>
          <p className="text-sm text-gray-500 font-light mt-4 md:mt-0">
            Designed & Built with React
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
