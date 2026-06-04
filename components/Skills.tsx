import { motion } from 'motion/react';
import { Cpu, Layout, Sparkles, CheckCircle2 } from 'lucide-react';
import { SKILLS_DATA } from '../data';

export default function Skills() {
  const getIcon = (name: string) => {
    switch (name) {
      case 'Layout':
        return <Layout className="text-purple-600 dark:text-purple-400" size={18} />;
      case 'Cpu':
        return <Cpu className="text-purple-600 dark:text-purple-400" size={18} />;
      default:
        return <Sparkles className="text-purple-600 dark:text-purple-400" size={18} />;
    }
  };

  return (
    <section
      id="skills"
      className="py-24 sm:py-32 bg-blue-100/30 dark:bg-[#0c0807] text-gray-900 dark:text-amber-50/90 transition-colors duration-300 border-t border-b border-gray-200/50 dark:border-[#211613]"
    >
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Header Block */}
        <div className="text-center md:text-left max-w-3xl mb-16">
          <span className="text-xs font-mono font-bold tracking-widest text-purple-600 dark:text-purple-400 uppercase">
            EXPERTISE
          </span>
          <h2 
            id="skills-timeline-header"
            className="text-3xl sm:text-4xl md:text-5xl font-sans font-extrabold tracking-tight mt-2 text-gray-900 dark:text-white"
          >
            Capabilities & Technologies
          </h2>
          <p className="mt-4 text-[#5e503f] dark:text-gray-400 max-w-xl text-sm leading-relaxed">
            A balanced foundation of programming principles, design structures, modern web standards, and intelligent helper systems.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {SKILLS_DATA.map((category, catIdx) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.5, delay: catIdx * 0.15 }}
              className="bg-white/70 dark:bg-[#110907]/60 rounded-2xl p-6 border border-gray-400/10 dark:border-[#2a1e1b]/70 backdrop-blur-xs shadow-xs flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center gap-3 mb-6">
                  <div className="p-2 bg-purple-100 dark:bg-purple-950/40 rounded-lg">
                    {getIcon(category.iconName)}
                  </div>
                  <h3 className="text-lg font-bold font-sans text-gray-950 dark:text-white">
                    {category.title}
                  </h3>
                </div>

                <div className="flex flex-wrap gap-2.5">
                  {category.skills.map((skill) => (
                    <span 
                      key={skill.name} 
                      className="px-3 py-1.5 bg-gray-50 hover:bg-purple-50 dark:bg-[#1c1210]/60 dark:hover:bg-[#251714] text-xs font-mono text-gray-700 dark:text-amber-100/90 rounded-lg border border-gray-200/50 dark:border-amber-950/15 flex items-center gap-1.5 select-none transition-all duration-200"
                    >
                      <CheckCircle2 size={12} className="text-purple-500 shrink-0" />
                      <span>{skill.name}</span>
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
        
      </div>
    </section>
  );
}
