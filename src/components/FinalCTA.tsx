import { motion } from 'framer-motion';
import { Mail, Phone } from 'lucide-react';
import { SOCIAL_LINKS } from '../data/constants';

export function FinalCTA() {
  const themes = [
    'Generative AI',
    'RAG Systems',
    'AI Agents',
    'Full-Stack Engineering',
    'Production AI Systems',
  ];

  return (
    <section className="py-32 px-4 sm:px-6 bg-gray-950">
      <motion.div
        className="max-w-4xl mx-auto text-center"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true, margin: '-100px' }}
      >
        <h2 className="text-5xl md:text-6xl lg:text-7xl font-bold text-gray-100 mb-8 leading-tight">
          I'm still <span className="text-indigo-500">building.</span>
        </h2>

        <p className="text-lg md:text-xl text-gray-300 leading-relaxed mb-10 font-light max-w-3xl mx-auto">
          From exploring software as an ENTC student to building AI agents, RAG systems and
          full-stack products, the direction has become clear.
        </p>

        <p className="text-base md:text-lg text-gray-400 mb-16 leading-relaxed font-light max-w-3xl mx-auto">
          I'm interested in building intelligent software that is not only technically interesting,
          but actually useful.
        </p>

        <div className="mb-20">
          <p className="text-xl font-semibold text-gray-200 mb-8">What I'm focused on:</p>
          <div className="flex flex-wrap justify-center gap-3">
            {themes.map((theme) => (
              <motion.span
                key={theme}
                className="px-5 py-2 bg-indigo-600/10 border border-indigo-500/30 text-indigo-400 rounded-lg text-sm font-medium hover:bg-indigo-600/20 hover:border-indigo-500/50 transition-all"
                whileHover={{ scale: 1.05 }}
              >
                {theme}
              </motion.span>
            ))}
          </div>
        </div>

        <div className="border-t border-gray-800/50 pt-16">
          <h3 className="text-4xl md:text-5xl font-bold text-gray-100 mb-6">
            Let's build something.
          </h3>
          <p className="text-lg text-gray-400 mb-12 font-light max-w-2xl mx-auto">
            Have an interesting problem, project, internship or opportunity? I'd love to hear about
            it.
          </p>

          <motion.div
            className="flex flex-col sm:flex-row gap-4 justify-center flex-wrap"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <a
              href={`mailto:${SOCIAL_LINKS.email}`}
              className="px-8 py-3 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-all font-medium shadow-lg hover:shadow-xl"
            >
              Get in touch
            </a>
            <a
              href={SOCIAL_LINKS.github}
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-3 border border-gray-600 text-gray-300 rounded-lg hover:border-gray-400 transition-all font-medium hover:bg-gray-900/50"
            >
              View GitHub
            </a>
            <a
              href={SOCIAL_LINKS.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-3 border border-gray-600 text-gray-300 rounded-lg hover:border-gray-400 transition-all font-medium hover:bg-gray-900/50"
            >
              Connect on LinkedIn
            </a>
          </motion.div>

          <div className="mt-12 flex flex-col items-center justify-center gap-4 text-sm sm:flex-row sm:gap-8">
            <a
              href={`mailto:${SOCIAL_LINKS.email}`}
              className="inline-flex items-center gap-2 text-gray-300 transition-colors hover:text-white"
            >
              <Mail size={17} aria-hidden="true" />
              <span>{SOCIAL_LINKS.email}</span>
            </a>
            <a
              href={`tel:${SOCIAL_LINKS.phone.replace(/\s/g, '')}`}
              className="inline-flex items-center gap-2 text-gray-300 transition-colors hover:text-white"
            >
              <Phone size={17} aria-hidden="true" />
              <span>{SOCIAL_LINKS.phone}</span>
            </a>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
