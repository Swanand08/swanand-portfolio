import { useState } from 'react';
import { motion } from 'framer-motion';
import { RESUME_URL } from '../data/constants';

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const menuItems = [
    { label: 'WORK', href: '#work' },
    { label: 'EXPERIENCE', href: '#experience' },
    { label: 'ABOUT', href: '#about' },
    { label: 'SKILLS', href: '#skills' },
  ];

  return (
    <nav className="fixed top-0 w-full bg-gray-950/90 backdrop-blur-md border-b border-gray-800/50 z-50">
      <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
        <motion.a
          href="#"
          className="text-lg font-bold text-gray-100 hover:text-indigo-400 transition-colors"
          whileHover={{ scale: 1.05 }}
        >
          SWANAND
        </motion.a>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-10">
          {menuItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="text-sm font-medium text-gray-400 hover:text-indigo-400 transition-colors"
            >
              {item.label}
            </a>
          ))}
          <motion.a
            href={RESUME_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="px-5 py-2 border border-indigo-500/40 text-indigo-400 rounded-lg hover:bg-indigo-500/10 hover:border-indigo-500/70 transition-all text-sm font-medium"
            whileHover={{ scale: 1.05 }}
          >
            RESUME ↗
          </motion.a>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden text-gray-400 hover:text-gray-200 text-2xl transition-colors"
          aria-label="Toggle menu"
        >
          {isOpen ? '✕' : '☰'}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          className="md:hidden bg-gray-900/95 backdrop-blur-md border-b border-gray-800/50 px-6 py-6 flex flex-col gap-6"
        >
          {menuItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="text-sm font-medium text-gray-300 hover:text-indigo-400 transition-colors"
              onClick={() => setIsOpen(false)}
            >
              {item.label}
            </a>
          ))}
          <a
            href={RESUME_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="px-5 py-2 border border-indigo-500/40 text-indigo-400 rounded-lg hover:bg-indigo-500/10 transition-all text-sm font-medium text-center"
            onClick={() => setIsOpen(false)}
          >
            Download Resume ↗
          </a>
        </motion.div>
      )}
    </nav>
  );
}
