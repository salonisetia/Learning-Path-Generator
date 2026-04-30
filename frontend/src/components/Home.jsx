import React from 'react';

// Sub-component for the features with refined hover effects
const FeatureCard = ({ title, desc, icon }) => (
  <div className="p-8 rounded-3xl bg-slate-900/50 border border-slate-800 hover:border-blue-500/50 hover:bg-slate-800/50 transition-all duration-500 group relative overflow-hidden">
    <div className="absolute top-0 right-0 w-24 h-24 bg-blue-500/5 blur-3xl rounded-full group-hover:bg-blue-500/10 transition-colors" />
    <div className="text-4xl mb-6 group-hover:scale-110 transition-transform duration-500 inline-block drop-shadow-xl">
      {icon}
    </div>
    <h3 className="text-xl font-bold text-white mb-3 tracking-tight">{title}</h3>
    <p className="text-slate-400 leading-relaxed text-sm group-hover:text-slate-300 transition-colors">
      {desc}
    </p>
  </div>
);

const Home = ({ onLogin, onSignUp, onAbout }) => {
  return (
    <div className="w-full min-h-screen bg-[#020617] text-slate-200 selection:bg-blue-500/30">
      {/* Background Decorative Elements */}
      <div className="fixed top-0 left-0 w-full h-full overflow-hidden pointer-events-none -z-10">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-600/10 rounded-full blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-purple-600/10 rounded-full blur-[120px]" />
      </div>

      {/* Navbar - Full Width Wrapper */}
      <div className="w-full border-b border-slate-800/50 backdrop-blur-md sticky top-0 z-50">
        <nav className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          {/* Logo */}
          <div 
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="flex items-center gap-3 text-white font-bold text-2xl cursor-pointer group"
          >
            <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center shadow-lg shadow-blue-600/20 group-hover:rotate-6 transition-all duration-300">
              <span className="text-white text-xl">E</span>
            </div>
            <span className="tracking-tighter">EducateU</span>
          </div>

          {/* Navigation Links */}
          <div className="hidden md:flex items-center gap-10 text-sm font-semibold text-slate-400 uppercase tracking-widest">
            <button className="hover:text-blue-400 transition-colors cursor-pointer">Home</button>
            <button 
              onClick={onAbout} 
              className="hover:text-blue-400 transition-colors cursor-pointer"
            >
              About
            </button>
            <button className="hover:text-blue-400 transition-colors cursor-pointer">Methodology</button>
          </div>

          {/* Auth Buttons */}
          <div className="flex items-center gap-4">
            <button 
              onClick={onLogin}
              className="text-sm font-bold text-slate-400 hover:text-white transition-all px-5 py-2"
            >
              Log In
            </button>
            <button 
              onClick={onSignUp}
              className="bg-white text-slate-950 hover:bg-blue-50 text-sm font-bold px-7 py-2.5 rounded-full shadow-xl shadow-white/5 transition-all active:scale-95"
            >
              Join Free
            </button>
          </div>
        </nav>
      </div>

      {/* Hero Section - Full Width with centered content */}
      <section className="w-full pt-28 pb-40 px-6">
        <div className="max-w-5xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-bold uppercase tracking-widest mb-8">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
            </span>
            AI-Powered Personalization
          </div>
          
          <h1 className="text-5xl md:text-8xl font-black text-white mb-8 tracking-tighter leading-[0.9]">
            The smarter way <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-blue-500 to-purple-500">
              to master skills.
            </span>
          </h1>
          
          <p className="text-slate-400 text-lg md:text-xl mb-12 max-w-2xl mx-auto leading-relaxed font-medium">
            Stop drowning in tutorials. Our AI creates a surgical learning roadmap tailored to your goals, pace, and existing knowledge.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button 
              onClick={onSignUp}
              className="w-full sm:w-auto bg-blue-600 hover:bg-blue-500 text-white px-10 py-5 rounded-2xl font-black text-lg shadow-2xl shadow-blue-600/30 transition-all hover:-translate-y-1 active:scale-95"
            >
              Build My Path — Free
            </button>
            <button className="w-full sm:w-auto px-10 py-5 rounded-2xl font-bold text-lg border border-slate-800 hover:bg-slate-800/50 transition-all">
              Watch Demo
            </button>
          </div>
        </div>
      </section>

      {/* Features - Full Width Section */}
      <section className="w-full bg-slate-900/30 py-32 border-y border-slate-900">
        <div className="max-w-7xl mx-auto px-6">
          <div className="mb-20">
            <h2 className="text-3xl font-bold text-white tracking-tight mb-4">Why EducateU?</h2>
            <div className="h-1 w-20 bg-blue-600 rounded-full" />
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <FeatureCard 
              title="Hyper-Adaptive" 
              desc="Our neural engine monitors your progress and restructures your curriculum in real-time if you find a topic too easy or too hard." 
              icon="🧠" 
            />
            <FeatureCard 
              title="Verified Resources" 
              desc="No more low-quality fluff. We aggregate the top 1% of documentation, videos, and sandboxes from across the web." 
              icon="💎" 
            />
            <FeatureCard 
              title="Milestone Tracking" 
              desc="Visualize your mastery with granular data points. Save your progress and pick up exactly where you left off, anywhere." 
              icon="📈" 
            />
          </div>
        </div>
      </section>

      {/* Footer - Full Width Section */}
      <footer className="w-full bg-[#020617] pt-24 pb-12 border-t border-slate-900">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-start gap-12 mb-20">
            <div className="max-w-sm">
              <div className="flex items-center gap-3 text-white font-bold text-2xl mb-6">
                <div className="w-8 h-8 bg-blue-600 rounded-lg" />
                <span className="tracking-tighter">EducateU</span>
              </div>
              <p className="text-slate-500 text-sm leading-relaxed">
                Empowering learners worldwide through intelligent, personalized education paths. Built for the next generation of engineers.
              </p>
            </div>
            
            <div className="grid grid-cols-2 md:grid-cols-3 gap-16">
              <div className="flex flex-col gap-4">
                <h4 className="text-white font-bold text-sm uppercase tracking-widest">Platform</h4>
                <a href="#" className="text-slate-500 hover:text-blue-400 text-sm transition-colors">Path Generator</a>
                <a href="#" className="text-slate-500 hover:text-blue-400 text-sm transition-colors">Resources</a>
                <a href="#" className="text-slate-500 hover:text-blue-400 text-sm transition-colors">Pricing</a>
              </div>
              <div className="flex flex-col gap-4">
                <h4 className="text-white font-bold text-sm uppercase tracking-widest">Company</h4>
                <button onClick={onAbout} className="text-left text-slate-500 hover:text-blue-400 text-sm transition-colors">About Us</button>
                <a href="#" className="text-slate-500 hover:text-blue-400 text-sm transition-colors">Privacy Policy</a>
                <a href="#" className="text-slate-500 hover:text-blue-400 text-sm transition-colors">Terms of Service</a>
              </div>
            </div>
          </div>
          
          <div className="flex flex-col md:flex-row justify-between items-center pt-12 border-t border-slate-900 gap-6">
            <p className="text-slate-600 text-xs font-medium">
              © 2026 EducateU. All rights reserved. Professional Grade Learning.
            </p>
            <div className="flex gap-6 items-center grayscale opacity-50">
              <span className="text-[10px] text-slate-400 font-bold tracking-widest uppercase">MERN STACK</span>
              <span className="text-[10px] text-slate-400 font-bold tracking-widest uppercase">OPENAI v4</span>
              <span className="text-[10px] text-slate-400 font-bold tracking-widest uppercase">TAILWIND v4</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Home;