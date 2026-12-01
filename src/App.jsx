import React, { useState, useEffect } from 'react';
import LandingPage from './pages/LandingPage';
import SignupPage from './pages/SignupPage';
import LoginPage from './pages/LoginPage';
import DashboardDemoPage from './pages/DashboardDemoPage';
import ClickSpark from './components/ClickSpark';
import { playClickSound } from './utils/soundEffects';

export default function App() {
  const [currentPage, setCurrentPage] = useState('landing'); // 'landing' | 'signup' | 'login' | 'dashboard'

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [currentPage]);

  const handleNavigate = (page) => {
    setCurrentPage(page);
  };

  const handleGlobalClickCapture = (e) => {
    const interactive = e.target.closest('button, a, [role="button"]');
    if (interactive && !interactive.hasAttribute('data-no-sound')) {
      playClickSound();
    }
  };

  return (
    <div className="w-full min-h-screen" onClickCapture={handleGlobalClickCapture}>
      <ClickSpark
        sparkColor={['#2563eb', '#38bdf8', '#06b6d4']}
        sparkSize={11}
        sparkRadius={26}
        sparkCount={8}
        shape="streak"
        duration={420}
      >
        {currentPage === 'landing' && <LandingPage onNavigate={handleNavigate} />}
        {currentPage === 'signup' && <SignupPage onNavigate={handleNavigate} />}
        {currentPage === 'login' && <LoginPage onNavigate={handleNavigate} />}
        {currentPage === 'dashboard' && <DashboardDemoPage onNavigate={handleNavigate} />}
      </ClickSpark>
    </div>
  );
}

