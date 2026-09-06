import { motion } from 'framer-motion';

export function Footer() {
  return (
    <footer className="bg-black border-t border-gray-800 py-12 px-6">
      <motion.div
        className="max-w-5xl mx-auto"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
      >
        <div className="flex flex-col md:flex-row justify-between items-center gap-8">
          <div>
            <p className="text-gray-400 text-sm">
              © 2026 Swanand Nalawade. Built with React, TypeScript, and Framer Motion.
            </p>
          </div>
          <p className="text-gray-500 text-sm">
            Designed to be a product experience, not just a resume.
          </p>
        </div>
      </motion.div>
    </footer>
  );
}
