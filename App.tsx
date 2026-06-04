import { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import Header from './components/Header';
import Hero from './components/Hero';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Certifications from './components/Certifications';
import CoCreationPortal from './components/CoCreationPortal';
import Education from './components/Education';
import AIAssistant from './components/AIAssistant';
import Footer from './components/Footer';
import LoginGate from './components/LoginGate';

export default function App() {
  const [isDarkMode, setIsDarkMode] = useState<boolean>(() => {
    const saved = localStorage.getItem('theme_preference');
    if (saved) return saved === 'dark';
    return window.matchMedia('(prefers-color-scheme: dark)').matches;
  });

  const [isAuthorized, setIsAuthorized] = useState<boolean>(() => {
    return localStorage.getItem('portfolio_authorized') === 'true';
  });

  // Reset scroll position to top upon login success
  useEffect(() => {
    if (isAuthorized) {
      window.scrollTo(0, 0);
    }
  }, [isAuthorized]);

  useEffect(() => {
    const root = document.documentElement;
    if (isDarkMode) {
      root.classList.add('dark');
      localStorage.setItem('theme_preference', 'dark');
    } else {
      root.classList.remove('dark');
      localStorage.setItem('theme_preference', 'light');
    }
  }, [isDarkMode]);

  const handleLogout = () => {
    setIsAuthorized(false);
    localStorage.removeItem('portfolio_authorized');
    localStorage.removeItem('portfolio_user_role');
    localStorage.removeItem('portfolio_user_name');
  };

  const handleAuthSuccess = () => {
    setIsAuthorized(true);
  };

  return (
    <AnimatePresence mode="wait">
      {!isAuthorized ? (
        <motion.div
          key="login-screen"
          initial={{ opacity: 1, scale: 1 }}
          exit={{ 
            opacity: 0, 
            scale: 0.96, 
            filter: 'blur(10px)',
            transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } 
          }}
          className="min-h-screen bg-[#ebf4fe] dark:bg-[#0a0605] text-[#2c2d42] dark:text-amber-50/90 font-sans transition-colors duration-300 selection:bg-purple-500 selection:text-white"
        >
          <LoginGate onSuccess={handleAuthSuccess} />
        </motion.div>
      ) : (
        <motion.div
          key="main-portfolio-screen"
          initial={{ opacity: 0, y: 15, filter: 'blur(5px)' }}
          animate={{ 
            opacity: 1, 
            y: 0, 
            filter: 'blur(0px)',
            transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } 
          }}
          className="min-h-screen bg-[#ebf4fe] dark:bg-[#0a0605] text-[#2c2d42] dark:text-amber-50/90 font-sans transition-colors duration-300 selection:bg-purple-500 selection:text-white"
        >
          {/* Decorative Progress indicator / smooth floating background accent dots */}
          <div className="pointer-events-none fixed -top-40 -left-40 w-[600px] h-[600px] bg-purple-500/5 dark:bg-purple-900/5 rounded-full blur-[120px] z-0" />
          <div className="pointer-events-none fixed -bottom-40 -right-40 w-[600px] h-[600px] bg-blue-500/5 dark:bg-blue-900/5 rounded-full blur-[120px] z-0" />

          {/* Primary visual sections */}
          <Header 
            isDarkMode={isDarkMode} 
            setIsDarkMode={setIsDarkMode} 
            isAuthorized={isAuthorized}
            onLogout={handleLogout}
          />
          
          <main id="main-portfolio-content" className="relative z-10 animate-fade-in">
            <Hero />
            <Projects />
            <Education />
            <Skills />
            <Certifications />
            <CoCreationPortal />
            <AIAssistant />
          </main>

          <Footer />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
