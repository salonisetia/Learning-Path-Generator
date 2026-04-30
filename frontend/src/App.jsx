import React, { useState, useEffect } from 'react';
import Home from './components/Home';
import PathView from './components/PathView';
import Login from './components/Login';
import SignUp from './components/SignUp';
import About from './components/About';
import CompleteProfile from './components/CompleteProfile';

function App() {
  const [view, setView] = useState('home'); 
  const [userGoal, setUserGoal] = useState('');

  // Persist session on refresh
  useEffect(() => {
    const user = JSON.parse(localStorage.getItem('user'));
    if (user && user.hasProfile) {
      setUserGoal(user.targetGoal);
      setView('path');
    }
  }, []);

  const handleLoginSuccess = () => {
    const user = JSON.parse(localStorage.getItem('user'));
    
    if (user && user.hasProfile) {
      setUserGoal(user.targetGoal || 'My Path');
      setView('path'); // Redirect to Dashboard
    } else {
      setView('complete-profile'); // Redirect to Setup
    }
  };

  const handleSignUpSuccess = () => setView('complete-profile');
  const handleProfileComplete = (goal) => { setUserGoal(goal); setView('path'); };

  return (
    <main className="min-h-screen">
      {view === 'home' && <Home onLogin={() => setView('login')} onSignUp={() => setView('signup')} onAbout={() => setView('about')} />}
      {view === 'path' && <PathView goal={userGoal} onBackToHome={() => setView('home')} />}
      {view === 'login' && <Login onBackToHome={() => setView('home')} onSwitchToSignUp={() => setView('signup')} onLoginSuccess={handleLoginSuccess} />}
      {view === 'signup' && <SignUp onBackToHome={() => setView('home')} onSwitchToLogin={() => setView('login')} onSignUpSuccess={handleSignUpSuccess} />}
      {view === 'complete-profile' && <CompleteProfile onComplete={handleProfileComplete} onBackToHome={() => setView('home')} />}
      {view === 'about' && <About onBackToHome={() => setView('home')} />}
    </main>
  );
}

export default App;