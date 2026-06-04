import { motion } from 'motion/react';
import { BookOpen, GraduationCap } from 'lucide-react';
import { TIMELINE } from '../data';

export default function Education() {
  return (
    <section
      id="education"
      className="py-24 sm:py-32 bg-transparent dark:bg-[#0a0605] text-[#2c2d42] dark:text-amber-50/90 transition-colors duration-300 relative overflow-hidden"
    >
      {/* Decorative ambient blurred overlays */}
      <div className="absolute top-1/4 right-[10%] w-72 h-72 rounded-full bg-purple-500/5 dark:bg-purple-950/5 blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 left-[5%] w-80 h-80 rounded-full bg-blue-500/5 dark:bg-blue-950/5 blur-3xl pointer-events-none" />

      <div className="max-w-4xl mx-auto px-6 relative z-10">
        
        {/* Section Header */}
        <div className="text-center md:text-left max-w-2xl mb-16">
          <span className="text-xs font-mono font-bold tracking-widest text-purple-600 dark:text-purple-400 uppercase">
            ACADEMIC BACKGROUND
          </span>
          <h2
            id="education-header"
            className="text-3xl sm:text-4xl font-sans font-extrabold tracking-tight text-gray-900 dark:text-amber-50 mt-2"
          >
            Education &{' '}
            <span className="bg-gradient-to-r from-blue-600 via-indigo-500 to-purple-600 bg-clip-text text-transparent font-black">
              Studies
            </span>
          </h2>
          <p className="mt-4 text-[#5e503f]/80 dark:text-gray-400 text-sm font-sans leading-relaxed">
            The formative academic institutions and specialized science streams directing my engineering objectives.
          </p>
        </div>

        {/* Simplified Left-bordered timeline list */}
        <div className="relative border-l-2 border-gray-200 dark:border-amber-950/15 pl-8 sm:pl-10 ml-4 max-w-3xl">
          <div className="space-y-12">
            {TIMELINE.map((item, index) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-100px' }}
                transition={{ duration: 0.6, delay: index * 0.15 }}
                className="relative group"
              >
                {/* Visual bullet marker mapping precisely over the border line */}
                <div className="absolute -left-[41px] sm:-left-[49px] top-1.5 w-6 h-6 rounded-full bg-white dark:bg-[#110a05] border-2 border-purple-500 dark:border-purple-400 flex items-center justify-center shadow-xs group-hover:scale-110 transition-transform duration-300">
                  <GraduationCap size={12} className="text-purple-600 dark:text-purple-400" />
                </div>

                {/* Timeline Content */}
                <div className="space-y-2">
                  {/* Date badge */}
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-purple-50 dark:bg-purple-950/20 text-xs font-mono font-bold text-purple-600 dark:text-purple-400">
                    {item.year}
                  </span>

                  {/* Title and school name */}
                  <h3 className="text-xl font-bold font-sans text-gray-900 dark:text-amber-50 group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors">
                    {item.title}
                  </h3>
                  
                  <p className="text-xs font-mono font-bold tracking-wide text-gray-400 dark:text-amber-200/40 uppercase">
                    {item.companyOrSchool}
                  </p>

                  {/* School description */}
                  <p className="text-sm sm:text-base leading-relaxed text-gray-600 dark:text-amber-100/70 max-w-2xl font-sans mt-2">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
