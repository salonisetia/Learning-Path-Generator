import React from 'react';

// Sub-component for a Roadmap Step
const RoadmapStep = ({ phase, title, items, status, isLast }) => (
  <div className="relative pl-10 pb-12 group">
    {/* Timeline Line */}
    {!isLast && (
      <div className="absolute left-[19px] top-8 bottom-0 w-0.5 bg-slate-800 group-hover:bg-blue-500/30 transition-colors" />
    )}
    
    {/* Timeline Dot */}
    <div className={`absolute left-0 top-1 w-10 h-10 rounded-full border-4 border-[#0f172a] flex items-center justify-center z-10 transition-all duration-300 ${
      status === 'complete' ? 'bg-emerald-500 shadow-[0_0_15px_rgba(16,185,129,0.4)]' : 
      status === 'active' ? 'bg-blue-600 shadow-[0_0_15px_rgba(37,99,235,0.4)]' : 'bg-slate-800'
    }`}>
      {status === 'complete' ? '✓' : ''}
    </div>

    {/* Content Card */}
    <div className="bg-slate-900/40 border border-slate-800 p-6 rounded-2xl hover:border-slate-700 hover:bg-slate-800/40 transition-all">
      <div className="flex justify-between items-start mb-4">
        <div>
          <span className="text-xs font-black uppercase tracking-widest text-blue-400 mb-1 block">Phase {phase}</span>
          <h3 className="text-xl font-bold text-white tracking-tight">{title}</h3>
        </div>
        {status === 'active' && (
          <span className="px-3 py-1 bg-blue-500/10 text-blue-400 text-[10px] font-bold rounded-full border border-blue-500/20">CURRENT PHASE</span>
        )}
      </div>
      <ul className="space-y-3">
        {items.map((item, idx) => (
          <li key={idx} className="flex items-center gap-3 text-slate-400 text-sm">
            <div className="w-1.5 h-1.5 rounded-full bg-slate-700" />
            {item}
          </li>
        ))}
      </ul>
      {status === 'active' && (
        <button className="mt-6 w-full py-3 bg-blue-600 hover:bg-blue-500 text-white rounded-xl font-bold text-sm transition-all active:scale-95 shadow-lg shadow-blue-600/20">
          Continue Learning
        </button>
      )}
    </div>
  </div>
);

const PathView = ({ goal, onBackToHome }) => {
  return (
    <div className="w-full min-h-screen bg-[#020617] text-slate-200 selection:bg-blue-500/30">
      {/* Top Navbar */}
      <nav className="w-full border-b border-slate-800/50 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <div className="flex items-center gap-3 text-white font-bold text-xl tracking-tighter">
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">E</div>
            <span>EducateU</span>
          </div>
          <button 
            onClick={onBackToHome}
            className="text-sm font-bold text-slate-400 hover:text-white transition-all px-4 py-2 rounded-lg hover:bg-slate-800"
          >
            Sign Out
          </button>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-6 py-12 flex flex-col lg:flex-row gap-12">
        
        {/* Left Sidebar - Stats & Goal */}
        <aside className="w-full lg:w-1/3 space-y-8">
          <div className="bg-gradient-to-br from-blue-600 to-indigo-700 p-8 rounded-3xl shadow-2xl shadow-blue-900/20">
            <h1 className="text-white text-3xl font-black tracking-tighter leading-tight mb-4 uppercase">
              {goal || "Full-Stack Developer"}
            </h1>
            <p className="text-blue-100/80 text-sm font-medium leading-relaxed">
              Based on your profile, we've curated a high-density roadmap to master this skill in 12 weeks.
            </p>
          </div>

          <div className="bg-slate-900/50 border border-slate-800 p-8 rounded-3xl">
            <h4 className="text-slate-500 text-[10px] font-black uppercase tracking-[0.2em] mb-6">Overall Progress</h4>
            <div className="flex items-end gap-2 mb-2">
              <span className="text-4xl font-black text-white">0%</span>
              <span className="text-slate-500 text-sm mb-1 pb-1">Completed</span>
            </div>
            <div className="w-full h-3 bg-slate-800 rounded-full overflow-hidden">
              <div className="w-0 h-full bg-blue-500" />
            </div>
            
            <div className="grid grid-cols-2 gap-4 mt-8">
              <div className="bg-slate-800/50 p-4 rounded-2xl">
                <p className="text-[10px] text-slate-500 uppercase font-bold mb-1">Modules</p>
                <p className="text-xl font-bold text-white">0 / 4</p>
              </div>
              <div className="bg-slate-800/50 p-4 rounded-2xl">
                <p className="text-[10px] text-slate-500 uppercase font-bold mb-1">Time Left</p>
                <p className="text-xl font-bold text-white">12w</p>
              </div>
            </div>
          </div>
        </aside>

        {/* Right Content - The Roadmap */}
        <div className="w-full lg:w-2/3">
          <div className="mb-12 flex justify-between items-center">
            <h2 className="text-2xl font-bold text-white tracking-tight">Your Roadmap</h2>
            <button className="text-blue-400 text-sm font-bold hover:text-blue-300 transition-colors">
              Download PDF
            </button>
          </div>

          <div className="relative">
            <RoadmapStep 
              phase="1" 
              status="active"
              title="Foundations & Core Concepts" 
              items={[
                "Understanding the ecosystem and tools",
                "Mastering fundamental syntax and logic",
                "Setting up your local development environment"
              ]} 
            />
            <RoadmapStep 
              phase="2" 
              status="locked"
              title="Intermediate Application" 
              items={[
                "Asynchronous programming & API integration",
                "Data structures and optimization",
                "Building your first functional prototype"
              ]} 
            />
            <RoadmapStep 
              phase="3" 
              status="locked"
              title="Advanced Systems Architecture" 
              items={[
                "Scalability and performance tuning",
                "Security best practices and encryption",
                "DevOps and deployment strategies"
              ]} 
            />
            <RoadmapStep 
              phase="4" 
              status="locked"
              isLast={true}
              title="Portfolio & Production" 
              items={[
                "Final Capstone Project",
                "Code review and refactoring",
                "Career preparation and networking"
              ]} 
            />
          </div>
        </div>
      </div>

      {/* Footer Branding */}
      <div className="max-w-7xl mx-auto px-6 py-12 border-t border-slate-900 mt-12 text-center md:text-left flex flex-col md:flex-row justify-between items-center gap-6">
        <p className="text-slate-600 text-xs font-medium uppercase tracking-widest">
          AI-Generated Roadmap • April 2026
        </p>
        <div className="flex gap-6 opacity-40 grayscale">
          <span className="text-[10px] font-bold text-slate-400">REACT v19</span>
          <span className="text-[10px] font-bold text-slate-400">MERN</span>
          <span className="text-[10px] font-bold text-slate-400">TAILWIND v4</span>
        </div>
      </div>
    </div>
  );
};

export default PathView;