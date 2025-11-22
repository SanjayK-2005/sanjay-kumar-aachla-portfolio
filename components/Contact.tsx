import React from 'react';
import { RESUME_DATA } from '../constants';
import { Mail, Phone, ArrowRight } from 'lucide-react';

const Contact: React.FC = () => {
  return (
    <section id="contact" className="py-10 bg-slate-900 dark:bg-slate-950 text-white relative overflow-hidden transition-colors duration-300">
       {/* Decorative Background */}
       <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-sky-500 via-sky-300 to-slate-900 dark:to-slate-950"></div>
       <div className="absolute -right-20 -bottom-20 w-96 h-96 bg-sky-900/20 rounded-full blur-3xl"></div>

       <div className="container mx-auto px-6 relative z-10">
         <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
           
           <div>
             <h2 className="font-display text-3xl md:text-5xl font-bold mb-3">Let's Work <br /><span className="text-sky-500">Together.</span></h2>
             <p className="text-slate-400 text-sm md:text-base mb-6 max-w-md leading-relaxed">
               I'm currently looking for opportunities in Full-Stack Development and Cyber Security. Have a project in mind or just want to say hi?
             </p>
             
             <div className="space-y-3">
               <a href={`mailto:${RESUME_DATA.contact.email}`} className="flex items-center gap-3 text-base hover:text-sky-400 transition-colors group">
                 <div className="w-8 h-8 bg-slate-800 flex items-center justify-center border border-slate-700 group-hover:border-sky-500 transition-colors rounded-none">
                   <Mail size={16} />
                 </div>
                 {RESUME_DATA.contact.email}
               </a>
               
               <div className="flex items-center gap-3 text-base hover:text-sky-400 transition-colors group cursor-default">
                 <div className="w-8 h-8 bg-slate-800 flex items-center justify-center border border-slate-700 group-hover:border-sky-500 transition-colors rounded-none">
                   <Phone size={16} />
                 </div>
                 {RESUME_DATA.contact.phone}
               </div>
             </div>

             <div className="mt-6 flex gap-3">
                {RESUME_DATA.socials.map(social => (
                  <a 
                    key={social.platform} 
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-4 py-2 border border-slate-700 hover:bg-sky-600 hover:border-sky-600 hover:text-white text-slate-300 transition-all duration-300 uppercase text-[10px] font-bold tracking-wider rounded-none"
                  >
                    {social.platform}
                  </a>
                ))}
             </div>
           </div>

           <div className="flex justify-center lg:justify-center">
             <div className="bg-white dark:bg-slate-900 text-slate-900 dark:text-white p-5 border-l-4 border-sky-500 rounded-2xl shadow-2xl w-full max-w-sm transition-colors duration-300">
               <h3 className="font-display text-base font-bold mb-3">Send a Message</h3>
               <form className="space-y-2" onSubmit={(e) => e.preventDefault()}>
                 <div>
                   <label className="block text-[10px] font-bold uppercase text-slate-500 dark:text-slate-400 mb-1">Name</label>
                   <input type="text" className="w-full border-b border-slate-200 dark:border-slate-700 bg-transparent py-0.5 text-slate-900 dark:text-white focus:border-sky-500 dark:focus:border-sky-500 focus:outline-none transition-colors rounded-none text-sm placeholder:text-slate-300 dark:placeholder:text-slate-600" placeholder="Your Name" />
                 </div>
                 <div>
                   <label className="block text-[10px] font-bold uppercase text-slate-500 dark:text-slate-400 mb-1">Email</label>
                   <input type="email" className="w-full border-b border-slate-200 dark:border-slate-700 bg-transparent py-0.5 text-slate-900 dark:text-white focus:border-sky-500 dark:focus:border-sky-500 focus:outline-none transition-colors rounded-none text-sm placeholder:text-slate-300 dark:placeholder:text-slate-600" placeholder="email@gmail.com" />
                 </div>
                 <div>
                   <label className="block text-[10px] font-bold uppercase text-slate-500 dark:text-slate-400 mb-1">Message</label>
                   <textarea rows={2} className="w-full border-b border-slate-200 dark:border-slate-700 bg-transparent py-0.5 text-slate-900 dark:text-white focus:border-sky-500 dark:focus:border-sky-500 focus:outline-none transition-colors rounded-none resize-none text-sm placeholder:text-slate-300 dark:placeholder:text-slate-600" placeholder="Tell me about your project..."></textarea>
                 </div>
                 
                 <button className="w-full bg-slate-900 dark:bg-sky-600 text-white py-2 uppercase tracking-widest text-[10px] font-bold hover:bg-sky-600 dark:hover:bg-sky-500 transition-colors flex justify-center items-center gap-2 group mt-1 rounded-xl">
                   Send Message <ArrowRight size={12} className="group-hover:translate-x-1 transition-transform" />
                 </button>
               </form>
             </div>
           </div>

         </div>
       </div>
    </section>
  );
};

export default Contact;