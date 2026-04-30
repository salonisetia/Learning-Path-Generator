import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-slate-900/50 border-t border-slate-800 py-12 mt-20">
      <div className="max-w-7xl mx-auto px-6 text-center text-slate-500">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8 mb-8">
          <div className="flex items-center gap-2 text-white font-bold text-xl">
            <div className="w-8 h-8 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg shadow-lg" />
            <span>EducateU</span>
          </div>
          
          <div className="flex gap-6 text-sm">
            <a href="#" className="hover:text-blue-400 transition-colors">Privacy</a>
            <a href="#" className="hover:text-blue-400 transition-colors">Terms</a>
            <a href="#" className="hover:text-emerald-400 transition-colors">Contact</a>
          </div>
        </div>
        
        <div className="h-px bg-gradient-to-r from-slate-700/50 to-transparent my-6" />
        
        <p className="text-xs opacity-75">
          © 2024 EducateU. Transforming the way the world learns. Made with ❤️ for developers.
        </p>
        
        <div className="flex gap-4 mt-4 text-xs opacity-60">
          <span>MERN Stack</span>
          <span>•</span>
          <span>OpenAI</span>
          <span>•</span>
          <span>Tailwind CSS</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

