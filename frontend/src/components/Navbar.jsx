import React from 'react';

const Navbar = ({ onLogin, onSignUp, onAbout, currentView }) => {
  return (
    <nav className="p-6 flex justify-between items-center max-w-7xl mx-auto backdrop-blur-sm sticky top-0 z-50 bg-slate-900/80 border-b border-slate-800">
      {/* Logo */}
      <div className="flex items-center gap-2 text-white font-bold text-xl cursor-pointer group">
        <div className="w-8 h-8 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg shadow-lg shadow-blue-500/50 group-hover:rotate-12 transition-transform" />
        <span>EducateU</span>
      </div>

      {/* Navigation Links */}
      <div className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-400">
        <button 
          onClick={() => onAbout()}
          className={`hover:text-blue-400 transition-colors px-3 py-2 rounded-lg ${
            currentView === 'about' ? 'text-blue-400 bg-blue-500/10 font-semibold' : ''
          }`}
        >
          About
        </button>
        <button className="hover:text-blue-400 transition-colors px-3 py-2 rounded-lg">How it Works</button>
      </div>

      {/* Auth Buttons */}
      <div className="flex items-center gap-4">
        <button 
          onClick={() => onLogin()}
          className="text-sm font-medium text-slate-400 hover:text-white transition-colors px-4 py-2 hover:bg-slate-800 rounded-lg"
        >
          Login
        </button>
        <button 
          onClick={() => onSignUp()}
          className="bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white text-sm font-bold px-6 py-2.5 rounded-full shadow-lg shadow-emerald-600/20 transition-all active:scale-95"
        >
          Sign Up
        </button>
      </div>
    </nav>
  );
};

export default Navbar;

