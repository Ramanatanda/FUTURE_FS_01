import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ExternalLink, Github, Layers, ArrowUpRight, FolderCode } from 'lucide-react';
import { PROJECTS } from '../data';
import { Project } from '../types';

export default function Projects() {
  const [activeCategory, setActiveCategory] = useState<string>('ALL');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const categories = ['ALL', 'AI & ML', 'Full-Stack', 'Mobile', 'Design'];

  const filteredProjects = activeCategory === 'ALL'
    ? PROJECTS
    : PROJECTS.filter((p) => p.category === activeCategory);

  return (
    <section
      id="projects"
      className="py-24 sm:py-32 bg-transparent dark:bg-[#0d0705] text-gray-900 dark:text-amber-50/90 transition-colors duration-300 relative"
    >
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 sm:mb-16 gap-4">
          <div>
            <span className="text-xs font-mono font-bold tracking-widest text-purple-600 dark:text-purple-400 uppercase">
              SELECTED CREATIONS
            </span>
            <h2 
              id="projects-header"
              className="text-3xl sm:text-4xl md:text-5xl font-sans font-extrabold tracking-tight mt-2 text-gray-900 dark:text-white"
            >
              Engineering Showcase
            </h2>
          </div>

          {/* Filtering Tabs */}
          <div 
            id="projects-category-tabs"
            className="flex flex-wrap gap-2 p-1 bg-gray-100 dark:bg-[#1a110e] rounded-xl self-start md:self-end"
          >
            {categories.map((cat) => (
              <button
                id={`projects-tab-${cat.toLowerCase().replace(' ', '-')}`}
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 rounded-lg text-xs font-mono font-bold tracking-wide transition-all duration-200 cursor-pointer ${
                  activeCategory === cat
                    ? 'bg-purple-600 text-white shadow-md'
                    : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-amber-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Projects Grid */}
        <motion.div
          id="projects-grid"
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.div
                id={`project-card-${project.id}`}
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4 }}
                className="group flex flex-col h-full bg-gray-50 dark:bg-[#110907] rounded-2xl border border-gray-200/60 dark:border-[#2a1e1b] overflow-hidden shadow-sm hover:shadow-xl hover:border-purple-500/20 transition-all duration-300"
              >
                {/* Project Image Panel */}
                <div className="relative aspect-video overflow-hidden bg-gray-100 dark:bg-gray-950">
                  <img
                    src={project.image}
                    alt={project.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                    <button
                      id={`project-expand-${project.id}`}
                      onClick={() => setSelectedProject(project)}
                      className="px-4 py-2 bg-white text-xs font-mono font-bold text-gray-900 rounded-lg shadow flex items-center gap-1.5 hover:bg-purple-600 hover:text-white transition-all cursor-pointer"
                    >
                      READ OVERVIEW <ArrowUpRight size={13} />
                    </button>
                  </div>
                  <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-black/70 backdrop-blur-md text-[9px] font-mono font-bold tracking-wider text-white uppercase border border-white/10">
                    {project.category}
                  </span>
                </div>

                {/* Body Details */}
                <div className="p-6 flex flex-col flex-grow">
                  <div className="flex items-start justify-between gap-1">
                    <h3 className="text-xl font-bold font-sans tracking-tight text-gray-900 dark:text-white group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors">
                      {project.title}
                    </h3>
                  </div>
                  <p className="text-sm text-[#5e503f] dark:text-gray-400 leading-relaxed mt-2 line-clamp-3">
                    {project.description}
                  </p>

                  {/* Tech stack badges */}
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {project.techStack.slice(0, 3).map((tech) => (
                      <span
                        key={tech}
                        className="px-2 py-0.5 rounded text-[10px] font-mono text-gray-600 dark:text-amber-100/65 bg-gray-200/60 dark:bg-[#211613]"
                      >
                        {tech}
                      </span>
                    ))}
                    {project.techStack.length > 3 && (
                      <span className="px-2 py-0.5 rounded text-[10px] font-mono text-gray-400 bg-transparent">
                        +{project.techStack.length - 3} more
                      </span>
                    )}
                  </div>

                  {/* Actions footer */}
                  <div className="mt-auto pt-6 flex items-center justify-between border-t border-gray-100 dark:border-[#2a1e1b]">
                    <button
                      id={`project-modal-trigger-${project.id}`}
                      onClick={() => setSelectedProject(project)}
                      className="text-xs font-mono font-bold text-purple-600 dark:text-purple-400 hover:underline flex items-center gap-1 cursor-pointer"
                    >
                      LEARN DETAILS
                    </button>
                    <div className="flex items-center space-x-2">
                      {project.githubUrl && (
                        <a
                          id={`project-github-${project.id}`}
                          href={project.githubUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="p-1.5 text-gray-500 hover:text-purple-600 dark:hover:text-purple-400 transition-colors cursor-pointer"
                        >
                          <Github size={15} />
                        </a>
                      )}
                      {project.liveUrl && (
                        <a
                          id={`project-live-${project.id}`}
                          href={project.liveUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="p-1.5 text-gray-500 hover:text-purple-600 dark:hover:text-purple-400 transition-colors cursor-pointer"
                        >
                          <ExternalLink size={15} />
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Detailed Modal Overlay */}
        <AnimatePresence>
          {selectedProject && (
            <motion.div
              id="project-overlay-modal"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm"
              onClick={() => setSelectedProject(null)}
            >
              <motion.div
                initial={{ scale: 0.95, y: 15 }}
                animate={{ scale: 1, y: 0 }}
                exit={{ scale: 0.95, y: 15 }}
                className="bg-white dark:bg-[#110907] text-[#2b2d42] dark:text-amber-50 rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto border border-gray-200 dark:border-[#2a1e1b] shadow-2xl relative"
                onClick={(e) => e.stopPropagation()}
              >
                {/* Modal image */}
                <div className="relative aspect-video w-full">
                  <img
                    src={selectedProject.image}
                    alt={selectedProject.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-4 right-4 flex space-x-2">
                    <button
                      id="close-project-modal"
                      onClick={() => setSelectedProject(null)}
                      className="p-2 rounded-full bg-black/60 text-white hover:bg-black/80 transition-colors border border-white/20"
                    >
                      ✕
                    </button>
                  </div>
                </div>

                {/* Modal info */}
                <div className="p-8">
                  <span className="text-xs font-mono font-bold tracking-wider text-purple-600 dark:text-purple-400 uppercase">
                    {selectedProject.category} / DETAILED OVERVIEW
                  </span>
                  <h3 className="text-2xl sm:text-3xl font-extrabold text-gray-950 dark:text-white mt-1">
                    {selectedProject.title}
                  </h3>

                  <p className="mt-4 text-sm sm:text-base text-gray-600 dark:text-amber-100/80 leading-relaxed">
                    {selectedProject.longDescription}
                  </p>

                  <h4 className="text-xs font-mono font-bold tracking-wider text-gray-400 uppercase mt-6 mb-2">
                    RESOURCES & PLATFORMS USED
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedProject.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1 bg-gray-100 dark:bg-[#201511] border border-gray-200 dark:border-[#2f201a] text-xs font-mono font-bold text-gray-700 dark:text-amber-100/90 rounded-lg"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Actions buttons */}
                  <div className="mt-8 pt-6 border-t border-gray-200 dark:border-[#2a1e1b] flex flex-col sm:flex-row gap-3">
                    {selectedProject.liveUrl && (
                      <a
                        id="modal-live-link"
                        href={selectedProject.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="flex-1 py-3 px-4 rounded-xl text-center text-xs font-mono font-bold tracking-wider text-white bg-purple-600 hover:bg-purple-700 transition-colors flex items-center justify-center gap-2 shadow-md shadow-purple-600/10 cursor-pointer"
                      >
                        <ExternalLink size={14} /> LIVE PRODUCTION PREVIEW
                      </a>
                    )}
                    {selectedProject.githubUrl && (
                      <a
                        id="modal-github-link"
                        href={selectedProject.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="flex-1 py-3 px-4 rounded-xl text-center text-xs font-mono font-bold tracking-wider text-gray-900 border border-gray-300 dark:border-[#2a1e1b] dark:text-amber-50 bg-transparent hover:bg-gray-50 dark:hover:bg-[#1a110d] transition-colors flex items-center justify-center gap-2 cursor-pointer"
                      >
                        <Github size={14} /> EXPLORE GITHUB REPOSITORY
                      </a>
                    )}
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
