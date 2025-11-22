import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-950 text-slate-500 py-8 border-t border-slate-900 dark:border-slate-800 transition-colors duration-300">
      <div className="container mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-4">
        <div className="text-sm">
          &copy; {new Date().getFullYear()} Sanjay Kumar Aachla. All rights reserved.
        </div>
        <div className="flex gap-6 text-sm font-medium">
          <a href="#" onClick={(e) => e.preventDefault()} className="hover:text-sky-500 transition-colors">Privacy</a>
          <a href="#" onClick={(e) => e.preventDefault()} className="hover:text-sky-500 transition-colors">Terms</a>
          <a 
            href="https://github.com/SanjayK-2005" 
            target="_blank" 
            rel="noopener noreferrer" 
            className="hover:text-sky-500 transition-colors"
          >
            GitHub
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;