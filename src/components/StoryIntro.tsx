import { motion } from 'framer-motion';

export function StoryIntro() {
  return (
    <section className="py-32 px-4 sm:px-6 bg-gray-950">
      <motion.div
        className="max-w-4xl mx-auto"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true, margin: '-100px' }}
      >
        <h2 className="text-5xl md:text-6xl font-bold text-gray-100 mb-10 leading-tight">
          It didn't start with AI.
        </h2>
        <p className="text-lg md:text-xl text-gray-300 leading-relaxed mb-8 font-light">
          I started as an Electronics & Telecommunication engineering student. But I had a strong
          interest in software development and consistently found myself exploring software tools,
          programming and AI.
        </p>
        <p className="text-lg text-gray-400 leading-relaxed italic font-light border-l-2 border-indigo-500/30 pl-6">
          "I didn't choose AI because it was trendy. I kept following what I enjoyed building."
        </p>
      </motion.div>
    </section>
  );
}
