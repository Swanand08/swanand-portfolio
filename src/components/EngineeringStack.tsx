import { motion } from 'framer-motion';

export function EngineeringStack() {
  const layers = [
    { label: 'Frontend', tech: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS'] },
    { label: 'API Layer', tech: ['FastAPI', 'REST', 'Node.js'] },
    { label: 'Application Logic', tech: ['Python', 'JavaScript', 'System Design'] },
    { label: 'AI / Agent Layer', tech: ['LangGraph', 'Claude API', 'LLMs'] },
    { label: 'Retrieval', tech: ['Vector Search', 'Embeddings'] },
    { label: 'Vector Database', tech: ['ChromaDB', 'Pinecone'] },
  ];

  return (
    <section className="py-24 px-6 bg-gradient-to-b from-gray-950 to-gray-900">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true, margin: '-100px' }}
          className="mb-16"
        >
          <h2 className="text-5xl font-bold text-white mb-6">Under the interface, there's a lot more going on.</h2>
          <p className="text-xl text-gray-400">
            A full-stack engineer understands every layer of the system.
          </p>
        </motion.div>

        <motion.div
          className="max-w-2xl mx-auto"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: '-100px' }}
        >
          {layers.map((layer, index) => (
            <motion.div
              key={layer.label}
              className="mb-4 last:mb-0"
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <div className="bg-gradient-to-r from-gray-800 to-gray-900 border border-gray-700 rounded-lg p-6">
                <h3 className="text-lg font-semibold text-white mb-3">{layer.label}</h3>
                <div className="flex flex-wrap gap-2">
                  {layer.tech.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 bg-blue-500/20 text-blue-300 text-sm rounded border border-blue-500/30"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
              {index < layers.length - 1 && (
                <div className="text-center text-gray-600 py-2">↓</div>
              )}
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
