import { motion } from 'framer-motion';
import { experiences } from '../data/experience';

export function ExperienceSection() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  };

  return (
    <section id="experience" className="py-24 px-6">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true, margin: '-100px' }}
          className="mb-16"
        >
          <h2 className="text-5xl font-bold text-white mb-6">Building outside my own projects.</h2>
          <p className="text-xl text-gray-400">
            Real-world experience working with teams and constraints.
          </p>
        </motion.div>

        <motion.div
          className="space-y-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
        >
          {experiences.map((exp) => (
            <motion.div
              key={exp.id}
              variants={itemVariants}
              className="border-l-2 border-blue-500 pl-8 py-4"
            >
              <h3 className="text-2xl font-semibold text-white mb-2">{exp.title}</h3>
              {exp.company && (
                <p className="text-blue-400 font-medium mb-4">
                  {exp.company} • {exp.role}
                </p>
              )}
              <p className="text-gray-300 mb-4 leading-relaxed">{exp.description}</p>
              <div className="mb-4">
                <p className="text-sm text-gray-500 uppercase tracking-wide mb-2">Problem</p>
                <p className="text-gray-400">{exp.problem}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500 uppercase tracking-wide mb-2">Technologies</p>
                <div className="flex flex-wrap gap-2">
                  {exp.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 bg-gray-800 text-gray-300 text-sm rounded"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Research Section */}
        <motion.div
          className="mt-16 pt-16 border-t border-gray-800"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true, margin: '-100px' }}
        >
          <h3 className="text-4xl font-bold text-white mb-6">Then I explored research.</h3>
          <div className="bg-gradient-to-br from-gray-800 to-gray-900 border border-gray-700 rounded-lg p-8">
            <h4 className="text-2xl font-semibold text-white mb-2">
              Early Detection of Diabetic Foot Using Thermography and Image Processing
            </h4>
            <p className="text-blue-400 font-medium mb-4">IIT Bombay Research Collaborator</p>
            <p className="text-gray-300 leading-relaxed">
              Worked on preprocessing, ROI segmentation, multi-domain feature extraction, and
              severity classification using MATLAB. The methodology spans four severity tiers and
              is currently under paper submission.
            </p>
            <p className="text-gray-500 mt-4 italic">
              Product building is one side of engineering. Research is another.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
