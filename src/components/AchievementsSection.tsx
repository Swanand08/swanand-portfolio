import { motion } from 'framer-motion';
import { achievements } from '../data/achievements';

export function AchievementsSection() {
  const getAchievementColor = (type: string) => {
    switch (type) {
      case 'WINNER':
        return 'from-yellow-900 to-yellow-800 border-yellow-700 text-yellow-300';
      case 'TOP_10':
        return 'from-blue-900 to-blue-800 border-blue-700 text-blue-300';
      case 'FINALIST':
        return 'from-purple-900 to-purple-800 border-purple-700 text-purple-300';
      default:
        return 'from-gray-800 to-gray-900 border-gray-700 text-gray-300';
    }
  };

  const getAchievementBadge = (type: string) => {
    const typeMap = {
      WINNER: '🏆 WINNER',
      TOP_10: '⭐ TOP 10',
      FINALIST: '🎯 FINALIST',
      HONOR: '✨ HONOR',
    };
    return typeMap[type as keyof typeof typeMap] || type;
  };

  return (
    <section className="py-24 px-6 bg-gradient-to-b from-gray-900 to-gray-950">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true, margin: '-100px' }}
          className="mb-16"
        >
          <h2 className="text-5xl font-bold text-white mb-6">I like building under pressure too.</h2>
          <p className="text-xl text-gray-400">
            Competitions and hackathons have been instrumental in my growth as an engineer.
          </p>
        </motion.div>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-3 gap-6"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: '-100px' }}
        >
          {achievements.map((achievement, index) => (
            <motion.div
              key={achievement.title}
              className={`bg-gradient-to-br ${getAchievementColor(
                achievement.type
              )} border rounded-lg p-8 text-center`}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <p className="text-sm font-bold mb-3 uppercase tracking-wider">
                {getAchievementBadge(achievement.type)}
              </p>
              <h3 className="text-xl font-semibold mb-2">{achievement.title}</h3>
              <p className="text-sm opacity-75">{achievement.year}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
