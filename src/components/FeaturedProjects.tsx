import { motion } from 'framer-motion';
import { projects } from '../data/projects';
import { ProjectCard } from './ProjectCard';

export function FeaturedProjects() {
  return (
    <section id="work" className="py-32 px-4 sm:px-6 bg-gray-950">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true, margin: '-100px' }}
          className="mb-24"
        >
          <h2 className="text-5xl md:text-6xl font-bold text-gray-100 mb-6 leading-tight">
            So I started building things that were actually useful.
          </h2>
          <p className="text-lg md:text-xl text-gray-400 font-light max-w-3xl">
            These projects represent chapters in my journey as a software engineer.
          </p>
        </motion.div>

        <div>
          {projects.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>

        {/* Transition Statement */}
        <motion.div
          className="py-24 text-center border-t border-gray-800/50 mt-16"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <p className="text-2xl md:text-3xl text-gray-300 mb-4 font-light">
            These projects taught me something simple:
          </p>
          <p className="text-3xl md:text-4xl font-bold text-indigo-400">
            AI becomes interesting when it becomes a product.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
