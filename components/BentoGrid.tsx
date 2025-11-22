import React, { useState } from 'react';
import { RESUME_DATA } from '../constants';
import { Code2, Database, Server, Send, Sparkles, GraduationCap, MapPin } from 'lucide-react';
import { askPortfolioAI } from '../services/geminiService';

const BentoGrid: React.FC = () => {
  const [prompt, setPrompt] = useState('');
  const [response, setResponse] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleAskAI = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!prompt.trim()) return;
    
    setLoading(true);
    const answer = await askPortfolioAI(prompt);
    setResponse(answer);
    setLoading(false);
  };

  return (
    <section id="bento" className="py-20 bg-slate-50 dark:bg-slate-950 transition-colors duration-300">
      <div className="container mx-auto px-6">
        <div className="mb-12">
          <h2 className="font-display text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-4 transition-colors">About & Expertise</h2>
          <div className="w-20 h-1 bg-sky-500"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 grid-rows-auto gap-4">
          
          {/* 1. Large Bio Tile */}
          <div className="md:col-span-2 bg-white dark:bg-slate-900 p-8 border border-slate-200 dark:border-slate-800 hover:border-sky-500 dark:hover:border-sky-500 transition-colors duration-300 group min-h-[240px] flex flex-col justify-between rounded-none shadow-sm">
            <div>
               <div className="flex items-center gap-3 mb-4 text-sky-500">
                 <Code2 size={24} />
                 <h3 className="font-display font-bold text-xl text-slate-900 dark:text-white">Full-Stack Developer</h3>
               </div>
               <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                 I build accessible, pixel-perfect, and performant web applications. My expertise spans across the entire stack, from intuitive front-end interfaces using <strong>Next.js</strong> to robust back-end systems powered by <strong>Python</strong> and <strong>MySQL</strong>.
               </p>
            </div>
            <div className="mt-6 flex flex-wrap gap-2">
              {['Next.js', 'React', 'Python', 'Flask', 'Cyber Security'].map(tag => (
                <span key={tag} className="px-3 py-1 bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 text-xs font-medium uppercase tracking-wide rounded-none transition-colors">
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* 2. AI Chat Tile - Interactive */}
          <div className="md:col-span-1 lg:col-span-2 bg-sky-50 dark:bg-sky-900/10 p-6 border border-sky-100 dark:border-sky-800/30 rounded-none flex flex-col relative overflow-hidden transition-colors duration-300">
            <div className="flex items-center gap-2 mb-2 text-sky-700 dark:text-sky-400">
              <Sparkles size={20} />
              <h3 className="font-display font-bold text-lg">Ask AI about me</h3>
            </div>
            
            <div className="flex-grow overflow-y-auto max-h-[120px] mb-4 pr-2 custom-scrollbar">
               {loading ? (
                 <div className="flex items-center gap-2 text-sky-600 dark:text-sky-400 text-sm animate-pulse">
                   <div className="w-2 h-2 bg-sky-600 dark:bg-sky-400 rounded-full"></div>
                   Thinking...
                 </div>
               ) : response ? (
                 <p className="text-sm text-slate-700 dark:text-slate-300 bg-white/50 dark:bg-slate-900/50 p-3 border-l-2 border-sky-400">{response}</p>
               ) : (
                 <p className="text-sm text-sky-800/70 dark:text-sky-200/50 italic">
                   "What tech stack did Sanjay use for the Quiz App?"<br/>
                   "What is his CGPA?"
                 </p>
               )}
            </div>

            <form onSubmit={handleAskAI} className="relative mt-auto">
              <input 
                type="text" 
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder="Type a question..."
                className="w-full py-3 pl-4 pr-12 text-sm bg-white dark:bg-slate-900 border border-sky-200 dark:border-sky-800 focus:outline-none focus:border-sky-500 dark:focus:border-sky-500 text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 rounded-none transition-colors"
              />
              <button 
                type="submit" 
                disabled={loading}
                className="absolute right-2 top-1/2 -translate-y-1/2 text-sky-500 hover:text-sky-700 dark:hover:text-sky-400 p-1"
              >
                <Send size={18} />
              </button>
            </form>
          </div>

          {/* 3. Education Stat */}
          <div className="md:col-span-1 bg-slate-900 dark:bg-slate-800 text-white p-6 flex flex-col justify-center border border-slate-900 dark:border-slate-800 rounded-none group hover:bg-slate-800 dark:hover:bg-slate-700 transition-colors">
             <GraduationCap size={32} className="mb-4 text-sky-400" />
             <h3 className="text-3xl font-display font-bold mb-1">2027</h3>
             <p className="text-slate-400 text-sm uppercase tracking-wider">B.Tech + M.Tech CSE</p>
             <p className="text-xs text-slate-500 mt-2">NIT Patna</p>
          </div>

          {/* 4. Stats / Location */}
          <div className="md:col-span-1 bg-white dark:bg-slate-900 p-6 border border-slate-200 dark:border-slate-800 flex flex-col justify-center items-center text-center rounded-none hover:border-sky-500 dark:hover:border-sky-500 transition-colors duration-300">
            <MapPin size={28} className="text-sky-500 mb-3" />
            <span className="font-display font-bold text-lg text-slate-900 dark:text-white">Patna, India</span>
            <span className="text-xs text-slate-500 dark:text-slate-400 mt-1 uppercase tracking-wide">Open to Relocation</span>
          </div>

          {/* 5. Skills Grid (Dense) */}
          <div className="md:col-span-1 lg:col-span-2 bg-white dark:bg-slate-900 p-6 border border-slate-200 dark:border-slate-800 rounded-none transition-colors duration-300">
            <h3 className="font-display font-bold text-lg mb-4 flex items-center gap-2 text-slate-900 dark:text-white">
              <Server size={20} className="text-slate-400" />
              Technical Arsenal
            </h3>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <h4 className="text-xs font-bold uppercase text-slate-400 dark:text-slate-500 mb-2">Languages</h4>
                <ul className="text-sm text-slate-700 dark:text-slate-300 space-y-1">
                  <li>Java</li>
                  <li>Python</li>
                  <li>JavaScript/TS</li>
                </ul>
              </div>
              <div>
                <h4 className="text-xs font-bold uppercase text-slate-400 dark:text-slate-500 mb-2">Databases</h4>
                <ul className="text-sm text-slate-700 dark:text-slate-300 space-y-1">
                  <li>MySQL</li>
                  <li>MongoDB</li>
                </ul>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default BentoGrid;