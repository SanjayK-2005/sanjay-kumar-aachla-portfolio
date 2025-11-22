import React from 'react';
import { RESUME_DATA } from '../constants';
import { Github, ExternalLink, FolderGit2 } from 'lucide-react';

const Projects: React.FC = () => {
  return (
    <section id="projects" className="py-24 bg-white dark:bg-slate-950 transition-colors duration-300">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16">
          <div>
            <h2 className="font-display text-3xl md:text-5xl font-bold text-slate-900 dark:text-white mb-4 transition-colors">Selected Works</h2>
            <div className="w-20 h-1 bg-sky-500"></div>
          </div>
          <a href="https://github.com/SanjayK-2005" target="_blank" rel="noopener noreferrer" className="hidden md:flex items-center gap-2 text-slate-500 hover:text-sky-600 dark:text-slate-400 dark:hover:text-sky-400 transition-colors mt-4 md:mt-0">
            <span>View detailed code on GitHub</span>
            <Github size={16} />
          </a>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {RESUME_DATA.projects.map((project, index) => (
            <div 
              key={index}
              className="group bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-8 hover:shadow-xl hover:border-sky-500 dark:hover:border-sky-500 transition-all duration-300 flex flex-col h-full relative top-0 hover:-top-2 rounded-none"
            >
              <div className="flex justify-between items-start mb-6">
                <div className="p-3 bg-sky-50 dark:bg-slate-800 text-sky-600 dark:text-sky-400 rounded-none transition-colors">
                  <FolderGit2 size={24} />
                </div>
                <span className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider border border-slate-100 dark:border-slate-800 px-2 py-1 transition-colors">
                  {project.period.split(' - ')[0]}
                </span>
              </div>
              
              <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white mb-3 group-hover:text-sky-600 dark:group-hover:text-sky-400 transition-colors">
                {project.title}
              </h3>
              
              <div className="flex flex-wrap gap-2 mb-6">
                {project.techStack.slice(0, 4).map((tech) => (
                  <span key={tech} className="text-xs text-slate-500 dark:text-slate-400 bg-slate-100 dark:bg-slate-800 px-2 py-1 rounded-none transition-colors">
                    {tech}
                  </span>
                ))}
              </div>

              <ul className="space-y-2 mb-8 flex-grow">
                {project.description.slice(0, 2).map((desc, i) => (
                  <li key={i} className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed flex items-start gap-2">
                    <span className="min-w-[4px] h-[4px] bg-sky-400 mt-2 rounded-full"></span>
                    {desc}
                  </li>
                ))}
              </ul>

              <div className="pt-6 border-t border-slate-100 dark:border-slate-800">
                 <span className="inline-flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-white group-hover:text-sky-600 dark:group-hover:text-sky-400 cursor-pointer transition-colors">
                    Read Details <ExternalLink size={14} />
                 </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;