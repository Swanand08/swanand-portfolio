import { motion } from 'framer-motion';
import type { Project } from '../data/projects';

interface ProjectCardProps {
  project: Project;
  index: number;
}

export function ProjectCard({ project, index }: ProjectCardProps) {
  const isEven = index % 2 === 0;

  return (
    <motion.div
      className={`grid grid-cols-1 lg:grid-cols-2 gap-16 items-center py-24 border-b border-gray-800/50 last:border-b-0`}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true, margin: '-100px' }}
    >
      {/* Content */}
      <div className={isEven ? 'lg:order-1' : 'lg:order-2'}>
        <motion.div
          initial={{ opacity: 0, x: isEven ? -30 : 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
        >
          <span className="text-xs md:text-sm text-indigo-400 font-semibold mb-4 block tracking-widest uppercase">
            {project.label}
          </span>
          <h3 className="text-4xl md:text-5xl font-bold text-gray-100 mb-4 leading-tight">
            {project.title}
          </h3>
          <p className="text-lg text-gray-400 mb-8 font-light">{project.subtitle}</p>

          <div className="mb-10 space-y-8">
            <div>
              <p className="text-xs text-gray-500 uppercase tracking-widest font-semibold mb-3">
                Story
              </p>
              <p className="text-base text-gray-300 leading-relaxed font-light">
                {project.story}
              </p>
            </div>
            <div>
              <p className="text-xs text-gray-500 uppercase tracking-widest font-semibold mb-3">
                Problem
              </p>
              <p className="text-base text-gray-300 leading-relaxed font-light">
                {project.problem}
              </p>
            </div>
            <div>
              <p className="text-xs text-gray-500 uppercase tracking-widest font-semibold mb-3">
                Solution
              </p>
              <p className="text-base text-gray-300 leading-relaxed font-light">
                {project.solution}
              </p>
            </div>
          </div>

          <div className="mb-10">
            <p className="text-xs text-gray-500 uppercase tracking-widest font-semibold mb-4">
              Key Features
            </p>
            <ul className="space-y-3">
              {project.features.map((feature, idx) => (
                <li key={idx} className="text-gray-300 flex items-start gap-3 font-light">
                  <span className="text-indigo-400 mt-1 flex-shrink-0">→</span>
                  {feature}
                </li>
              ))}
            </ul>
          </div>

          <div className="mb-10">
            <p className="text-xs text-gray-500 uppercase tracking-widest font-semibold mb-4">
              Technologies
            </p>
            <div className="flex flex-wrap gap-3">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="px-4 py-2 bg-gray-800/30 border border-gray-700/50 text-gray-300 text-sm rounded-lg font-light hover:bg-gray-800/50 transition-colors"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          <div className="flex gap-4 flex-wrap">
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 bg-indigo-600/10 border border-indigo-500/30 text-indigo-400 rounded-lg hover:bg-indigo-600/20 hover:border-indigo-500/50 transition-all font-medium text-sm"
              >
                View on GitHub →
              </a>
            )}
            {project.liveDemo && (
              <a
                href={project.liveDemo}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 bg-gray-700/30 border border-gray-600/50 text-gray-300 rounded-lg hover:bg-gray-700/50 hover:border-gray-600 transition-all font-medium text-sm"
              >
                Live Demo →
              </a>
            )}
          </div>
        </motion.div>
      </div>

      {/* Visual Placeholder */}
      <div
        className={`relative h-96 bg-gradient-to-br from-gray-800/50 to-gray-900/50 border border-gray-700/50 rounded-xl overflow-hidden ${
          isEven ? 'lg:order-2' : 'lg:order-1'
        }`}
      >
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center">
            <div className="text-6xl mb-4 font-light text-gray-600">
              {index === 0 && '🚀'}
              {index === 1 && '📚'}
              {index === 2 && '🏥'}
            </div>
            <p className="text-gray-500 font-light">{project.title}</p>
            <p className="text-gray-600 text-sm mt-2">{project.subtitle}</p>
          </div>
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-gray-950/50 to-transparent pointer-events-none" />
      </div>
    </motion.div>
  );
}
