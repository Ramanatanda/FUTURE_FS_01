import { Mail, Phone, Heart, Sparkles, MessageSquareCode } from 'lucide-react';
import { PERSONAL_DETAILS } from '../data';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const handleScrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer 
      id="portfolio-footer" 
      className="bg-[#150f0d] text-gray-400 border-t border-[#2d1e1a] py-16 px-6 font-sans"
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 pb-12 border-b border-[#2d1e1a]">
          {/* Col 1: Bio */}
          <div className="space-y-4 md:col-span-2">
            <div className="flex items-center space-x-2 font-mono">
              <div className="w-8 h-8 rounded bg-purple-600 flex items-center justify-center font-bold text-white text-base shadow-md">
                R
              </div>
              <span className="text-xl font-bold tracking-tight text-white">
                Robenus<span className="text-purple-500">.</span>
              </span>
            </div>
            <p className="text-xs leading-relaxed max-w-sm text-gray-400">
              A bespoke engineering platform designed to host professional accomplishments, certified capacities, dynamic systems showcase, and generative AI capabilities offline or online.
            </p>
          </div>

          {/* Col 2: Navigation Links */}
          <div className="space-y-4">
            <h4 className="text-xs font-mono font-bold tracking-wider text-white uppercase">
              COORDINATES
            </h4>
            <ul className="space-y-2 text-xs font-mono">
              <li>
                <button 
                  onClick={() => handleScrollTo('hero')} 
                  className="hover:text-purple-400 transition-colors cursor-pointer"
                >
                  INTRO/HERO
                </button>
              </li>
              <li>
                <button 
                  onClick={() => handleScrollTo('projects')} 
                  className="hover:text-purple-400 transition-colors cursor-pointer"
                >
                  ENGINEERING PROJECTS
                </button>
              </li>
              <li>
                <button 
                  onClick={() => handleScrollTo('education')} 
                  className="hover:text-purple-400 transition-colors cursor-pointer"
                >
                  EDUCATION & EDUCATION PATH
                </button>
              </li>
              <li>
                <button 
                  onClick={() => handleScrollTo('skills')} 
                  className="hover:text-purple-400 transition-colors cursor-pointer"
                >
                  CORE SKILLS
                </button>
              </li>
              <li>
                <button 
                  onClick={() => handleScrollTo('certificates')} 
                  className="hover:text-purple-400 transition-colors cursor-pointer"
                >
                  CERTIFICATES
                </button>
              </li>
              <li>
                <button 
                  onClick={() => handleScrollTo('ai-assistant')} 
                  className="hover:text-purple-400 transition-colors cursor-pointer"
                >
                  AI ASSISTANT
                </button>
              </li>
            </ul>
          </div>

          {/* Col 3: Contact quick facts */}
          <div className="space-y-4">
            <h4 className="text-xs font-mono font-bold tracking-wider text-white uppercase">
              OFFLINE CHANNELS
            </h4>
            <ul className="space-y-2.5 text-xs font-mono text-gray-400">
              <li className="flex items-center gap-2">
                <Mail size={13} className="text-purple-500 shrink-0" />
                <a 
                  id="footer-email-link"
                  href={`mailto:regasarobenus08@gmail.com`} 
                  className="hover:text-white transition-colors"
                >
                  regasarobenus08@gmail.com
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Phone size={13} className="text-purple-500 shrink-0" />
                <a 
                  id="footer-phone-link"
                  href={`tel:+251994395750`} 
                  className="hover:text-white transition-colors"
                >
                  +251994395750
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Sparkles size={13} className="text-purple-400 shrink-0 animate-pulse" />
                <span>Addis Ababa, Ethiopia</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Copy lines */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-[11px] font-mono text-gray-500 gap-4">
          <span className="flex items-center gap-1">
            © {currentYear} {PERSONAL_DETAILS.fullName}. All rights reserved under local codes.
          </span>
          <span className="flex items-center gap-1.5 bg-[#1c1210] px-3 py-1.5 rounded-lg border border-[#2d1e1a]">
            <MessageSquareCode size={13} className="text-purple-500" />
            <span>Engaged in robust "Vibe Coding" & Gemini Agent Orchestration</span>
          </span>
        </div>
      </div>
    </footer>
  );
}
