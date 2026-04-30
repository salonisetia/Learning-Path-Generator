import React, { useState } from 'react';

const Login = ({ onSwitchToSignUp, onBackToHome, onLoginSuccess }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch('http://localhost:5000/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json();

      if (response.ok) {
        localStorage.setItem('token', data.token);
        // CRITICAL: Save the user object with the hasProfile flag
        localStorage.setItem('user', JSON.stringify(data.user)); 
        onLoginSuccess();
      } else {
        setError(data.message || 'Login failed');
      }
    } catch (err) {
      setError('Server error. Is the backend running?');
    }
  };

  return (
    <div className="min-h-screen bg-[#0f172a] flex items-center justify-center px-6 relative overflow-hidden">
      <div className="absolute top-1/4 -left-20 w-96 h-96 bg-blue-600/20 rounded-full blur-[120px]" />
      <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-emerald-500/10 rounded-full blur-[120px]" />

      <div className="w-full max-w-md relative">
        <button onClick={onBackToHome} className="text-slate-500 hover:text-blue-400 mb-8 transition-colors flex items-center gap-2 text-sm">
          ← Back to Home
        </button>

        <div className="bg-slate-900/50 border border-slate-700/50 backdrop-blur-xl p-8 rounded-3xl shadow-2xl">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-extrabold text-white tracking-tight">Welcome Back</h2>
            <p className="text-slate-400 mt-2">Resume your learning journey.</p>
          </div>

          {error && <div className="text-red-500 text-sm mb-4 text-center">{error}</div>}

          <form onSubmit={handleSubmit} className="space-y-6">
            <input 
              type="email" required placeholder="Email Address" value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full bg-slate-800/50 border border-slate-700 rounded-xl px-4 py-3 text-white focus:ring-2 focus:ring-blue-500/50 outline-none"
            />
            <input 
              type="password" required placeholder="Password" value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-slate-800/50 border border-slate-700 rounded-xl px-4 py-3 text-white focus:ring-2 focus:ring-blue-500/50 outline-none"
            />
            <button type="submit" className="w-full bg-blue-600 hover:bg-blue-50 text-white font-bold py-3.5 rounded-xl transition-all active:scale-95">
              Sign In
            </button>
          </form>

          <div className="mt-8 pt-8 border-t border-slate-800 text-center">
            <button onClick={onSwitchToSignUp} className="text-blue-500 font-bold hover:underline text-sm">
              Don't have an account? Sign up
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;