import React from 'react';

const About = ({ onBackToHome }) => {
  return (
    <div className="min-h-screen bg-[#0f172a] text-slate-200">
      {/* Back Button */}
      <button 
        onClick={onBackToHome}
        className="group flex items-center gap-2 text-slate-500 hover:text-blue-400 transition-colors p-6"
      >
        <span className="group-hover:-translate-x-1 transition-transform">←</span> 
        Back to Home
      </button>
      <div className="max-w-4xl mx-auto px-6">
        {/* Hero Section */}
        <section className="mb-20">
          <h1 className="text-4xl md:text-6xl font-extrabold text-white mb-6">
            We're fixing the way <br />
            <span className="text-blue-500">the world learns.</span>
          </h1>
          <p className="text-lg text-slate-400 leading-relaxed max-w-2xl">
            In an era of infinite content, the problem isn't finding information—it's filtering it. 
            LuminaAI was built to transform "search results" into "actionable intelligence."
          </p>
        </section>

        {/* How it Works Grid */}
        <div className="grid md:grid-cols-2 gap-12 mb-32">
          <div>
            <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
              <span className="w-8 h-8 rounded-full bg-blue-500/20 text-blue-400 flex items-center justify-center text-sm">01</span>
              The Problem
            </h3>
            <p className="text-slate-400 text-sm leading-relaxed">
              Traditional learning starts with a Google search that leads to 50 open tabs. 
              Most learners quit because they don't know where to start or which resource is actually current.
            </p>
          </div>
          <div>
            <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
              <span className="w-8 h-8 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center text-sm">02</span>
              Our Solution
            </h3>
            <p className="text-slate-400 text-sm leading-relaxed">
              Our AI acts as a digital librarian and master tutor. It cross-references top-tier 
              documentation, tutorials, and videos to build a linear, logical path tailored to your specific time-box.
            </p>
          </div>
        </div>

        {/* Tech Stack */}
        <div className="p-8 rounded-3xl bg-slate-900/50 border border-slate-800 text-center mb-20">
          <h2 className="text-2xl font-bold text-white mb-8">Powered by Modern Intelligence</h2>
          <div className="flex flex-wrap justify-center gap-8 opacity-60">
            <span className="text-xl font-bold tracking-widest uppercase">MERN Stack</span>
            <span className="text-xl font-bold tracking-widest uppercase">OpenAI</span>
            <span className="text-xl font-bold tracking-widest uppercase">Tailwind CSS</span>
            <span className="text-xl font-bold tracking-widest uppercase">Vector DB</span>
          </div>
        </div>

        {/* Quote */}
        <div className="text-center">
          <p className="text-slate-500 italic text-lg">"The best way to predict the future is to learn how to build it."</p>
        </div>
      </div>
    </div>
  );
};

export default About;

