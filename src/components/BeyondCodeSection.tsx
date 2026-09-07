import { motion } from 'framer-motion';

export function BeyondCodeSection() {
  const leadership = [
    { title: 'Football Captain', org: 'PVGCOET', description: 'Led the team to state and all-India tournaments. Selected for National Football Camp.' },
    { title: 'Joint General Secretary', org: 'EDC PVG', description: 'Entrepreneurship Development Cell leadership.' },
    { title: 'Sports Head', org: 'TESA', description: 'Tech Entrepreneurship Student Association.' },
    { title: 'Curation Team', org: 'TEDxPVGCOET', description: 'Curating talks on technology and innovation.' },
  ];

  return (
    <section id="about" className="py-24 px-6">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true, margin: '-100px' }}
          className="mb-16"
        >
          <h2 className="text-5xl font-bold text-white mb-6">Beyond code.</h2>
          <p className="text-xl text-gray-400 leading-relaxed max-w-3xl">
            Building software taught me how to think. Football taught me how to work with people,
            handle pressure and keep going when things don't go according to plan.
          </p>
        </motion.div>

        <motion.div
          className="grid grid-cols-1 lg:grid-cols-5 gap-6 mb-20"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true, margin: '-100px' }}
        >
          <div className="lg:col-span-2 relative h-[28rem] overflow-hidden rounded-xl border border-gray-700/50 bg-gray-900 group">
            <img
              src="/images/swanand.jpeg"
              alt="Swanand in a professional portrait"
              className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-gray-950/80 via-transparent to-transparent" />
            <p className="absolute bottom-5 left-6 text-sm text-white/80">The person behind the work</p>
          </div>
          <div className="lg:col-span-3 relative h-[28rem] overflow-hidden rounded-xl border border-gray-700/50 bg-gray-900 group">
            <img
              src="/images/swanand%20football.jpeg"
              alt="Swanand holding a football trophy"
              className="h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-gray-950/80 via-transparent to-transparent" />
            <p className="absolute bottom-5 left-6 text-sm text-white/80">Leadership beyond the screen</p>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          {leadership.map((role, index) => (
            <motion.div
              key={role.title}
              className="bg-gradient-to-br from-gray-800 to-gray-900 border border-gray-700 rounded-lg p-8"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <h3 className="text-xl font-semibold text-white mb-2">{role.title}</h3>
              <p className="text-blue-400 font-medium mb-4">{role.org}</p>
              <p className="text-gray-300">{role.description}</p>
            </motion.div>
          ))}
        </div>

        {/* Education */}
        <motion.div
          className="border-t border-gray-800 pt-16"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true, margin: '-100px' }}
        >
          <h3 className="text-4xl font-bold text-white mb-8">Where it all started.</h3>

          <div className="bg-gradient-to-br from-blue-900/20 to-gray-900 border border-blue-800/30 rounded-lg p-12">
            <h4 className="text-2xl font-semibold text-white mb-2">
              B.E. Electronics & Telecommunication Engineering
            </h4>
            <p className="text-blue-400 font-medium mb-6">
              PVG's College of Engineering and Technology, Pune • 2023–2027
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div>
                <p className="text-sm text-gray-500 uppercase tracking-wide mb-2">CGPA</p>
                <p className="text-3xl font-bold text-white">8.6</p>
              </div>
              <div>
                <p className="text-sm text-gray-500 uppercase tracking-wide mb-2">HSC</p>
                <p className="text-3xl font-bold text-white">76.83%</p>
              </div>
              <div>
                <p className="text-sm text-gray-500 uppercase tracking-wide mb-2">SSC</p>
                <p className="text-3xl font-bold text-white">95.20%</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
