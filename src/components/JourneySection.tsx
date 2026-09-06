import { motion } from 'framer-motion';

export function JourneySection() {
  const stages = [
    { label: 'Learning', examples: ['Java', 'Python', 'JavaScript'] },
    { label: 'Experimenting', examples: ['AI APIs', 'Computer Vision', 'ML'] },
    { label: 'Building', examples: ['RAG', 'Agents', 'Full Stack'] },
    { label: 'Shipping', examples: ['Deployed Products'] },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.6 },
    },
  };

  return (
    <section className="py-24 px-6">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true, margin: '-100px' }}
          className="mb-16"
        >
          <h2 className="text-5xl font-bold text-white mb-6">Then I started building.</h2>
          <p className="text-xl text-gray-400">
            Learning technologies is useful. Building something with them is where things started
            to click.
          </p>
        </motion.div>

        <motion.div
          className="grid grid-cols-2 md:grid-cols-4 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
        >
          {stages.map((stage, index) => (
            <motion.div key={stage.label} variants={itemVariants} className="text-center">
              <div className="mb-4 flex items-center justify-center">
                <h3 className="text-2xl font-semibold text-white">{stage.label}</h3>
                {index < stages.length - 1 && (
                  <span className="ml-4 text-gray-500 text-2xl hidden md:inline">↓</span>
                )}
              </div>
              <div className="flex flex-wrap gap-2 justify-center">
                {stage.examples.map((example) => (
                  <span
                    key={example}
                    className="px-3 py-1 bg-gray-800 text-gray-300 text-sm rounded"
                  >
                    {example}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
