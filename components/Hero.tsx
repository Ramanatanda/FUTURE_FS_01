import { motion } from 'motion/react';
import { ArrowRight, MessageSquareCode } from 'lucide-react';

export default function Hero() {
  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen pt-28 pb-16 flex items-center justify-center bg-transparent dark:bg-[#0a0605] transition-colors duration-300 px-6 overflow-hidden md:py-32"
    >
      {/* Editorial aesthetic ambient noise or soft warm radial background overlays */}
      <div className="absolute inset-0 bg-radial-[circle_at_70%_30%] from-blue-50/30 to-transparent pointer-events-none" />
      <div className="absolute top-1/4 right-1/4 w-80 h-80 rounded-full bg-purple-300/10 dark:bg-purple-900/5 blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 left-1/4 w-72 h-72 rounded-full bg-blue-300/10 dark:bg-blue-900/5 blur-3xl pointer-events-none" />

      <div className="max-w-4xl mr-auto ml-0 text-left z-10 flex flex-col items-start w-full">
        {/* Big Bold Display Headline with Premium Staggered Animation */}
        <motion.h1
          id="hero-headline"
          variants={{
            hidden: { opacity: 0 },
            visible: {
              opacity: 1,
              transition: {
                staggerChildren: 0.03,
                delayChildren: 0.1,
              },
            },
          }}
          initial="hidden"
          animate="visible"
          className="text-4xl sm:text-6xl md:text-7xl font-sans font-extrabold text-gray-900 dark:text-amber-50 leading-[1.1] tracking-tighter text-left max-w-4xl mr-auto flex flex-col gap-y-2 sm:gap-y-3"
        >
          {/* Row 1: Greeting & Welcome (Staggered Characters) */}
          <div className="flex flex-wrap gap-x-2 sm:gap-x-3 items-center select-none">
            {/* Animated Word "Hi," */}
            <span className="flex overflow-hidden py-1">
              {"Hi,".split("").map((char, index) => (
                <motion.span
                  key={index}
                  className="inline-block origin-bottom font-sans cursor-default text-gray-800 dark:text-gray-100"
                  variants={{
                    hidden: { y: "115%", opacity: 0, rotate: 6 },
                    visible: {
                      y: 0,
                      opacity: 1,
                      rotate: 0,
                      transition: { type: 'spring', stiffness: 120, damping: 12 }
                    }
                  }}
                  whileHover={{
                    y: -8,
                    scale: 1.15,
                    color: "#a855f7",
                    textShadow: "0 0 12px rgba(168, 85, 247, 0.4)",
                    transition: { type: 'spring', stiffness: 400, damping: 10 }
                  }}
                >
                  {char}
                </motion.span>
              ))}
            </span>

            {/* Animated Word "welcome" */}
            <span className="flex overflow-hidden py-1">
              {"welcome".split("").map((char, index) => (
                <motion.span
                  key={index}
                  className="inline-block origin-bottom font-sans cursor-default text-gray-800 dark:text-gray-100"
                  variants={{
                    hidden: { y: "115%", opacity: 0, rotate: 6 },
                    visible: {
                      y: 0,
                      opacity: 1,
                      rotate: 0,
                      transition: { type: 'spring', stiffness: 120, damping: 12 }
                    }
                  }}
                  whileHover={{
                    y: -8,
                    scale: 1.15,
                    color: "#6366f1",
                    textShadow: "0 0 12px rgba(99, 102, 241, 0.4)",
                    transition: { type: 'spring', stiffness: 400, damping: 10 }
                  }}
                >
                  {char}
                </motion.span>
              ))}
            </span>

            {/* Animated Word "to" */}
            <span className="flex overflow-hidden py-1">
              {"to".split("").map((char, index) => (
                <motion.span
                  key={index}
                  className="inline-block origin-bottom font-sans cursor-default text-gray-800 dark:text-gray-100"
                  variants={{
                    hidden: { y: "115%", opacity: 0, rotate: 6 },
                    visible: {
                      y: 0,
                      opacity: 1,
                      rotate: 0,
                      transition: { type: 'spring', stiffness: 120, damping: 12 }
                    }
                  }}
                  whileHover={{
                    y: -8,
                    scale: 1.15,
                    color: "#06b6d4",
                    textShadow: "0 0 12px rgba(6, 182, 212, 0.4)",
                    transition: { type: 'spring', stiffness: 400, damping: 10 }
                  }}
                >
                  {char}
                </motion.span>
              ))}
            </span>
          </div>

          {/* Row 2: Name & Portfolio */}
          <div className="flex flex-wrap gap-x-2 sm:gap-x-3 items-baseline select-none">
            {/* Interactive "Robenus's" characters */}
            <span className="flex overflow-hidden py-1">
              {"Robenus`s".split("").map((char, index) => (
                <motion.span
                  key={index}
                  className="inline-block origin-bottom font-sans cursor-default font-black bg-gradient-to-r from-blue-600 via-indigo-500 to-cyan-400 bg-clip-text text-transparent drop-shadow-xs"
                  variants={{
                    hidden: { y: "115%", opacity: 0, rotate: -6 },
                    visible: {
                      y: 0,
                      opacity: 1,
                      rotate: 0,
                      transition: { type: 'spring', stiffness: 120, damping: 10 }
                    }
                  }}
                  whileHover={{
                    y: -10,
                    scale: 1.2,
                    filter: "brightness(1.1)",
                    transition: { type: 'spring', stiffness: 400, damping: 8 }
                  }}
                >
                  {char}
                </motion.span>
              ))}
            </span>

            {/* Interactive "Portfolio." characters */}
            <span className="flex overflow-hidden py-1">
              {"Portfolio.".split("").map((char, index) => (
                <motion.span
                  key={index}
                  className="inline-block origin-bottom font-sans cursor-default text-[#3d3a4e] dark:text-gray-200"
                  variants={{
                    hidden: { y: "115%", opacity: 0, rotate: 6 },
                    visible: {
                      y: 0,
                      opacity: 1,
                      rotate: 0,
                      transition: { type: 'spring', stiffness: 100, damping: 12 }
                    }
                  }}
                  whileHover={{
                    y: -8,
                    scale: 1.15,
                    color: "#ff007f",
                    textShadow: "0 0 12px rgba(255, 0, 127, 0.4)",
                    transition: { type: 'spring', stiffness: 400, damping: 10 }
                  }}
                >
                  {char}
                </motion.span>
              ))}
            </span>
          </div>
        </motion.h1>

        {/* Explanatory subtitle */}
        <motion.p
          id="hero-subtitle"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="mt-8 text-base sm:text-lg text-[#5e503f] dark:text-amber-100/70 max-w-2xl mr-auto leading-relaxed"
        >
          Architecting resilient server integrations, high-performance Android solutions, and fluid generative UI workflows. Focused on aligning complex code with pixel-grade design patterns.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          id="hero-ctas"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.85, ease: [0.16, 1, 0.3, 1] }}
          className="mt-10 flex flex-col sm:flex-row items-center justify-start gap-4 border-t border-gray-400/20 pt-8 w-full"
        >
          <button
            id="hero-cta-projects"
            onClick={() => scrollToSection('projects')}
            className="w-full sm:w-auto px-8 py-3.5 rounded-full text-xs font-mono font-bold tracking-wider text-white bg-purple-600 hover:bg-purple-700 active:scale-98 transition-all shadow-lg shadow-purple-600/10 flex items-center justify-center gap-2 group cursor-pointer focus:outline-none"
          >
            EXPLORE PROJECTS
            <ArrowRight size={14} className="group-hover:translate-x-1.5 transition-transform duration-300" />
          </button>

          <button
            id="hero-cta-chat"
            onClick={() => scrollToSection('ai-assistant')}
            className="w-full sm:w-auto px-8 py-3.5 rounded-full text-xs font-mono font-bold tracking-wider text-gray-900 bg-white hover:bg-gray-50 border border-gray-300 dark:border-[#2a1e1b] dark:bg-[#110a05] dark:text-amber-100 dark:hover:bg-[#1a110a] active:scale-98 transition-all flex items-center justify-center gap-2 cursor-pointer focus:outline-none"
          >
            <MessageSquareCode size={14} className="text-purple-600 dark:text-purple-400" />
            TALK TO MY AI TWIN
          </button>
        </motion.div>
      </div>

      {/* Decorative clean coordinates scroll label */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5">
        <span className="text-[9px] font-mono tracking-widest text-[#5e503f]/50 dark:text-amber-100/30 uppercase">
          SCROLL TO EXPLORE
        </span>
        <div className="w-1 h-3 rounded-full bg-gradient-to-b from-[#5c4f3c] to-transparent dark:from-amber-200/40 animate-bounce" />
      </div>
    </section>
  );
}
