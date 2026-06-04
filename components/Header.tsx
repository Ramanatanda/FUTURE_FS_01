import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, Sun, Moon, FileText, Download, Phone, Mail, Lock } from 'lucide-react';
import { PERSONAL_DETAILS } from '../data';

interface HeaderProps {
  isDarkMode: boolean;
  setIsDarkMode: (val: boolean) => void;
  isAuthorized?: boolean;
  onLogout?: () => void;
}

export default function Header({ isDarkMode, setIsDarkMode, isAuthorized, onLogout }: HeaderProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [showCVEffect, setShowCVEffect] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'PROJECTS', href: '#projects' },
    { name: 'EDUCATION', href: '#education' },
    { name: 'SKILLS', href: '#skills' },
    { name: 'CERTIFICATES', href: '#certificates' },
    { name: 'CONTACT ME', href: '#co-creation' },
    { name: 'AI ASSISTANT', href: '#ai-assistant' },
  ];

  const handlePrintCV = () => {
    setShowCVEffect(true);
    setTimeout(() => {
      window.print();
      setShowCVEffect(false);
    }, 800);
  };

  return (
    <>
      <header
        id="navbar-header"
        className={`fixed top-0 left-0 w-full z-40 transition-all duration-300 ${
          isScrolled
            ? 'bg-white/85 dark:bg-[#0d0a09]/85 backdrop-blur-md shadow-sm border-b border-gray-100 dark:border-[#2a1e1b]'
            : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          {/* Logo Name */}
          <a
            id="brand-logo"
            href="#hero"
            className="flex items-center space-x-2 font-mono"
            onClick={(e) => {
              e.preventDefault();
              document.getElementById('hero')?.scrollIntoView({ behavior: 'smooth' });
            }}
          >
            <div className="w-8 h-8 rounded bg-purple-600 flex items-center justify-center font-bold text-white text-base shadow-md">
              R
            </div>
            <span className="text-xl font-bold tracking-tight text-gray-900 dark:text-amber-50">
              Robenus<span className="text-purple-600">.</span>
            </span>
          </a>

          {/* Desktop Navigation */}
          <nav id="desktop-nav" className="hidden md:flex items-center space-x-8">
            <ul className="flex items-center space-x-8 text-xs font-mono tracking-wider text-gray-600 dark:text-gray-300">
              {navLinks.map((link) => (
                <li key={link.name}>
                  <a
                    id={`nav-link-${link.name.toLowerCase()}`}
                    href={link.href}
                    className="hover:text-purple-600 dark:hover:text-purple-400 transition-colors font-medium relative py-1 group"
                  >
                    {link.name}
                    <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-purple-600 group-hover:w-full transition-all duration-300" />
                  </a>
                </li>
              ))}
            </ul>

            {/* Actions */}
            <div className="flex items-center space-x-4 pl-4 border-l border-gray-200 dark:border-[#2a1e1b]">
              {/* Dark mode Toggle */}
              <button
                id="theme-toggle-desktop"
                onClick={() => setIsDarkMode(!isDarkMode)}
                className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-[#1c1412] text-gray-600 dark:text-gray-300 transition-all active:scale-95 cursor-pointer"
                title="Toggle visual style"
              >
                {isDarkMode ? <Sun size={18} /> : <Moon size={18} />}
              </button>

              {isAuthorized && onLogout && (
                <button
                  id="lock-portfolio-desktop"
                  onClick={onLogout}
                  className="p-2 rounded-full hover:bg-red-50 text-gray-600 hover:text-red-600 dark:hover:bg-red-950/20 dark:text-gray-300 dark:hover:text-red-400 transition-all active:scale-95 cursor-pointer"
                  title="Lock Environment"
                >
                  <Lock size={18} />
                </button>
              )}

              {/* CV Download Button */}
              <button
                id="cv-download-desktop"
                onClick={handlePrintCV}
                className="px-4 py-2 rounded-full text-xs font-mono font-bold tracking-wide text-white bg-purple-600 hover:bg-purple-700 active:scale-95 transition-all shadow-md flex items-center gap-1.5 focus:outline-none focus:ring-2 focus:ring-purple-400 focus:ring-offset-2 cursor-pointer"
              >
                <FileText size={14} />
                CV
              </button>
            </div>
          </nav>

          {/* Mobile Hamburguer Toggle */}
          <div className="flex items-center space-x-3 md:hidden">
            <button
              id="theme-toggle-mobile"
              onClick={() => setIsDarkMode(!isDarkMode)}
              className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-[#1c1412] text-gray-600 dark:text-gray-300 transition-colors cursor-pointer"
            >
              {isDarkMode ? <Sun size={18} /> : <Moon size={18} />}
            </button>

            {isAuthorized && onLogout && (
              <button
                id="lock-portfolio-mobile"
                onClick={onLogout}
                className="p-2 rounded-full hover:bg-red-100 text-gray-600 hover:text-red-600 dark:hover:bg-red-950/30 dark:text-gray-300 dark:hover:text-red-400 transition-colors cursor-pointer"
                title="Lock Environment"
              >
                <Lock size={18} />
              </button>
            )}

            <button
              id="mobile-menu-toggle"
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 text-gray-700 dark:text-amber-50 rounded cursor-pointer"
              aria-label="Toggle menu"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Panel */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              id="mobile-navigation-panel"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.2 }}
              className="md:hidden bg-white dark:bg-[#0d0a09] border-b border-gray-100 dark:border-[#2a1e1b] overflow-hidden"
            >
              <div className="px-6 py-4 flex flex-col space-y-4 font-mono text-sm tracking-wide">
                {navLinks.map((link) => (
                  <a
                    id={`mobile-nav-link-${link.name.toLowerCase()}`}
                    key={link.name}
                    href={link.href}
                    onClick={() => setIsOpen(false)}
                    className="text-gray-600 dark:text-gray-300 hover:text-purple-600 dark:hover:text-purple-400 transition-colors py-1"
                  >
                    {link.name}
                  </a>
                ))}
                <div className="pt-2 border-t border-gray-100 dark:border-[#2a1e1b]">
                  <button
                    id="cv-download-mobile"
                    onClick={() => {
                      setIsOpen(false);
                      handlePrintCV();
                    }}
                    className="w-full flex items-center justify-center gap-2 py-2.5 rounded-lg bg-purple-600 font-bold text-white text-xs tracking-wider"
                  >
                    <FileText size={15} />
                    CV PDF / PRINT
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* CV Printing/Review overlay visual for user interaction */}
      <AnimatePresence>
        {showCVEffect && (
          <motion.div
            id="cv-preview-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4 backdrop-blur-sm"
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              className="bg-white text-gray-900 rounded-2xl max-w-2xl w-full p-8 shadow-2xl overflow-y-auto max-h-[90vh] border border-gray-100 font-sans"
            >
              <div className="flex justify-between items-start border-b pb-6 mb-6">
                <div>
                  <h1 className="text-3xl font-bold tracking-tight text-gray-900">{PERSONAL_DETAILS.fullName}</h1>
                  <p className="text-purple-600 font-semibold font-mono text-sm mt-1">{PERSONAL_DETAILS.title}</p>
                </div>
                <div className="text-right text-xs text-gray-500 font-mono space-y-1">
                  <div className="flex items-center gap-1 justify-end">
                    <Mail size={12} /> {PERSONAL_DETAILS.email}
                  </div>
                  <div className="flex items-center gap-1 justify-end">
                    <Phone size={12} /> {PERSONAL_DETAILS.phone}
                  </div>
                  <div>Ethiopia</div>
                </div>
              </div>

              <div className="space-y-6 text-sm">
                <div>
                  <h2 className="text-base font-bold text-gray-900 border-l-4 border-purple-600 pl-2 mb-2 font-mono uppercase tracking-wider">
                    Executive Profile
                  </h2>
                  <p className="text-gray-600 leading-relaxed font-sans mt-1">
                    An advanced systems application architect. Specializes in full-stack JavaScript architectures, Android mobile frameworks, and integrating Google GenAI models server-side safely. Focused on elegant user interface layout, code modularity, and high-performance algorithms.
                  </p>
                </div>

                <div>
                  <h2 className="text-base font-bold text-gray-900 border-l-4 border-purple-600 pl-2 mb-2 font-mono uppercase tracking-wider">
                    Core Certifications
                  </h2>
                  <ul className="list-disc pl-5 text-gray-600 space-y-1.5 mt-1">
                    <li>
                      <strong>Android Developer Fundamentals</strong> – Google Mobile Ecosystem Partners
                    </li>
                    <li>
                      <strong>Programming Fundamentals</strong> – Algorithmic paradigms, clean coding formats
                    </li>
                    <li>
                      <strong>Vibe Coding</strong> – Advanced prompt workflows, multi-agent frameworks, AI automation
                    </li>
                    <li>
                      <strong>AI Fundamentals</strong> – Large generative architectures and deployment
                    </li>
                  </ul>
                </div>

                <div>
                  <h2 className="text-base font-bold text-gray-900 border-l-4 border-purple-600 pl-2 mb-2 font-mono uppercase tracking-wider">
                    Core Technologies
                  </h2>
                  <div className="grid grid-cols-2 gap-2 text-xs font-mono text-gray-600 mt-1">
                    <div>• Frontend: React, TypeScript, Next.js, Tailwind CSS 4.0, Framer Motion</div>
                    <div>• Backend: Node.js, Express, RESTful APIs, WebSockets</div>
                    <div>• Generative Toolkit: Google GenAI (Gemini 3.5), Embeddings, Agent Orchestration</div>
                    <div>• Platforms/DB: Android (Kotlin), Local SQLite, Firebase, MongoDB</div>
                  </div>
                </div>

                <div>
                  <h2 className="text-base font-bold text-gray-900 border-l-4 border-purple-600 pl-2 mb-2 font-mono uppercase tracking-wider">
                    Education & Experience Highlights
                  </h2>
                  <div className="space-y-3 mt-1">
                    <div>
                      <div className="flex justify-between font-semibold text-gray-950">
                        <span>Lead Full-Stack / Assistant AI Engineer</span>
                        <span className="font-mono text-xs">2024 - Present</span>
                      </div>
                      <p className="text-xs text-gray-500 font-mono">Innovative AI Studio</p>
                    </div>
                    <div>
                      <div className="flex justify-between font-semibold text-gray-950">
                        <span>Developer studies & Algorithmic Design</span>
                        <span className="font-mono text-xs">2022 - 2023</span>
                      </div>
                      <p className="text-xs text-gray-500 font-mono">Software Engineering Academy</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="border-t pt-6 mt-8 flex justify-between items-center text-xs text-gray-400">
                <span className="font-mono">Generated from Live Portfolio System</span>
                <div className="flex items-center gap-2">
                  <span className="text-purple-600 font-bold flex items-center gap-1 animate-pulse">
                    <Download size={12} className="animate-bounce" />
                    Preparing system print dialogue...
                  </span>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
