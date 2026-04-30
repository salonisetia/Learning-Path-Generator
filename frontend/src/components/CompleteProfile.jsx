import React, { useState } from 'react';

const CompleteProfile = ({ onComplete, onBackToHome }) => {
  const [formData, setFormData] = useState({
    targetGoal: '',
    skillLevel: 'Beginner',
    weeklyHours: '',
    preferredStyle: 'Video',
    existingSkills: '',
    preferredTech: 'React',
    projectType: 'Portfolio'
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    const token = localStorage.getItem('token');

    try {
      const res = await fetch('http://localhost:5000/api/profile/complete', {
      method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(formData)
      });

      if (res.ok) {
        alert("Profile set! Generating your path...");
        onComplete(formData.targetGoal); // Pass goal
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleInputChange = (field, value) => {
    setFormData({
      ...formData,
      [field]: value
    });
  };

  return (
    <div className="min-h-screen bg-[#0f172a] flex items-center justify-center px-6 relative overflow-hidden">
      {/* Glow Effects */}
      <div className="absolute top-1/4 left-1/4 w-80 h-80 bg-emerald-500/20 rounded-full blur-[120px]" />
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-purple-500/10 rounded-full blur-[120px]" />

      <div className="w-full max-w-md relative z-10">
        <button 
          onClick={onBackToHome}
          className="text-slate-500 hover:text-emerald-400 mb-8 transition-colors flex items-center gap-2 text-sm"
        >
          ← Back to Home
        </button>

        <div className="bg-slate-900/50 border border-slate-700/50 backdrop-blur-xl p-8 rounded-3xl shadow-2xl">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-extrabold text-white tracking-tight">Complete Your Profile</h2>
            <p className="text-slate-400 mt-2 max-w-xs mx-auto">
              Tell us about yourself to get your personalized learning path.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-xs font-bold uppercase tracking-widest text-slate-500 mb-2 ml-1">Target Goal</label>
              <input 
                className="w-full bg-slate-800/50 border border-slate-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-emerald-500/50 transition-all placeholder:text-slate-600"
                placeholder="e.g. Frontend Developer, Full Stack Engineer" 
                value={formData.targetGoal}
                onChange={(e) => handleInputChange('targetGoal', e.target.value)}
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-widest text-slate-500 mb-2 ml-1">Current Skill Level</label>
              <select 
                className="w-full bg-slate-800/50 border border-slate-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-emerald-500/50"
                value={formData.skillLevel}
                onChange={(e) => handleInputChange('skillLevel', e.target.value)}
              >
                <option value="Beginner">Beginner</option>
                <option value="Intermediate">Intermediate</option>
                <option value="Advanced">Advanced</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-widest text-slate-500 mb-2 ml-1">Weekly Hours Available</label>
              <input 
                type="number" 
                className="w-full bg-slate-800/50 border border-slate-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-emerald-500/50"
                placeholder="e.g. 10"
                value={formData.weeklyHours}
                onChange={(e) => handleInputChange('weeklyHours', e.target.value)}
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-widest text-slate-500 mb-2 ml-1">Preferred Learning Style</label>
              <select 
                className="w-full bg-slate-800/50 border border-slate-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-emerald-500/50"
                value={formData.preferredStyle}
                onChange={(e) => handleInputChange('preferredStyle', e.target.value)}
              >
                <option value="Video">Video Tutorials</option>
                <option value="Reading">Reading Docs</option>
                <option value="Projects">Project-Based</option>
                <option value="Practice">Coding Practice</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-widest text-slate-500 mb-2 ml-1">Preferred Technologies/Languages</label>
              <select 
                className="w-full bg-slate-800/50 border border-slate-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-emerald-500/50"
                value={formData.preferredTech}
                onChange={(e) => handleInputChange('preferredTech', e.target.value)}
              >
                <option value="React">React</option>
                <option value="Node.js">Node.js</option>
                <option value="Python">Python</option>
                <option value="JavaScript">JavaScript</option>
                <option value="TypeScript">TypeScript</option>
                <option value="Java">Java</option>
                <option value="Go">Go</option>
                <option value="Rust">Rust</option>
                <option value="C#">C#</option>
                <option value="PHP">PHP</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-widest text-slate-500 mb-2 ml-1">Project Type Interest</label>
              <select 
                className="w-full bg-slate-800/50 border border-slate-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-emerald-500/50"
                value={formData.projectType}
                onChange={(e) => handleInputChange('projectType', e.target.value)}
              >
                <option value="E-commerce">E-commerce</option>
                <option value="Portfolio">Portfolio</option>
                <option value="Social Media Clone">Social Media Clone</option>
                <option value="Utility Tools">Utility Tools</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-widest text-slate-500 mb-2 ml-1">Existing Skills</label>
              <textarea 
                className="w-full bg-slate-800/50 border border-slate-700 rounded-xl px-4 py-3 text-white h-24 resize-none focus:outline-none focus:ring-2 focus:ring-emerald-500/50"
                placeholder="React, basic CSS, some JavaScript..."
                value={formData.existingSkills}
                onChange={(e) => handleInputChange('existingSkills', e.target.value)}
              />
            </div>

            <button 
              type="submit"
              className="w-full bg-emerald-600 hover:bg-emerald-500 text-white font-bold py-3.5 rounded-xl transition-all shadow-lg shadow-emerald-600/20 active:scale-[0.98]"
            >
              Save & Generate My Path
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default CompleteProfile;
