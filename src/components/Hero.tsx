import { motion } from 'framer-motion';
import { SOCIAL_LINKS, RESUME_URL } from '../data/constants';

export function Hero() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: 'easeOut' as const },
    },
  };

  return (
    <section className="min-h-screen flex items-center justify-center pt-32 pb-16 px-4 sm:px-6">
      <motion.div
        className="max-w-5xl w-full text-center"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {/* Main Headline */}
        <motion.h1
          className="text-5xl sm:text-6xl lg:text-7xl font-bold text-gray-100 mb-8 leading-tight"
          variants={itemVariants}
        >
          Building intelligent software products with{' '}
          <span className="text-indigo-500">Generative AI.</span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          className="text-lg md:text-xl text-gray-400 mb-6 leading-relaxed font-light"
          variants={itemVariants}
        >
          Software Engineer focused on Generative AI, RAG systems, and building production-ready
          applications.
        </motion.p>

        {/* Supporting Narrative */}
        <motion.p
          className="text-base md:text-lg text-gray-500 mb-16 leading-relaxed max-w-3xl mx-auto font-light"
          variants={itemVariants}
        >
          I started as an Electronics & Telecommunication engineering student, but software kept
          pulling me in. What began as curiosity turned into a habit of building — from AI
          experiments to full-stack products, agentic systems and deployed applications.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          className="flex flex-col sm:flex-row gap-4 justify-center mb-16"
          variants={itemVariants}
        >
          <a
            href="#work"
            className="px-8 py-3 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-all font-medium shadow-lg hover:shadow-xl"
          >
            Explore my work
          </a>
          <a
            href={RESUME_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="px-8 py-3 border border-gray-600 text-gray-300 rounded-lg hover:border-gray-400 transition-all font-medium hover:bg-gray-900/50"
          >
            ↓ Download Resume
          </a>
        </motion.div>

        {/* Social Links */}
        <motion.div className="flex justify-center gap-6 flex-wrap" variants={itemVariants}>
          <a
            href={SOCIAL_LINKS.github}
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-400 hover:text-indigo-400 transition-colors px-4 py-2 border border-gray-600 rounded-lg hover:border-gray-400 font-medium text-sm"
            aria-label="GitHub"
          >
            GitHub
          </a>
          <a
            href={SOCIAL_LINKS.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-400 hover:text-indigo-400 transition-colors px-4 py-2 border border-gray-600 rounded-lg hover:border-gray-400 font-medium text-sm"
            aria-label="LinkedIn"
          >
            LinkedIn
          </a>
          <a
            href={`mailto:${SOCIAL_LINKS.email}`}
            className="text-gray-400 hover:text-indigo-400 transition-colors px-4 py-2 border border-gray-600 rounded-lg hover:border-gray-400 font-medium text-sm"
            aria-label="Email"
          >
            Email
          </a>
        </motion.div>
      </motion.div>
    </section>
  );
}
