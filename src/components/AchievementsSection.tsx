import { motion } from 'framer-motion';
import { Award, Medal, Sparkles, Trophy } from 'lucide-react';
import { achievements } from '../data/achievements';

export function AchievementsSection() {
  const getAchievementColor = (type: string) => {
    switch (type) {
      case 'WINNER':
        return 'border-amber-400/30 bg-amber-300/[0.06] text-amber-200';
      case 'TOP_10':
        return 'border-cyan-400/30 bg-cyan-300/[0.06] text-cyan-200';
      case 'FINALIST':
        return 'border-fuchsia-400/30 bg-fuchsia-300/[0.06] text-fuchsia-200';
      default:
        return 'border-white/15 bg-white/[0.04] text-gray-200';
    }
  };

  const getAchievementBadge = (type: string) => {
    const typeMap = {
      WINNER: 'WINNER',
      TOP_10: 'TOP 10',
      FINALIST: 'FINALIST',
      HONOR: 'HONOR',
    };
    return typeMap[type as keyof typeof typeMap] || type;
  };

  const getAchievementIcon = (type: string) => {
    if (type === 'WINNER') return Trophy;
    if (type === 'TOP_10') return Medal;
    if (type === 'FINALIST') return Award;
    return Sparkles;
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
          {achievements.map((achievement, index) => {
            const AchievementIcon = getAchievementIcon(achievement.type);

            return (
            <motion.div
              key={achievement.title}
              className={`group relative min-h-64 overflow-hidden rounded-2xl border p-7 shadow-2xl shadow-black/20 transition-transform duration-300 hover:-translate-y-1 ${getAchievementColor(
                achievement.type
              )}`}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <span className="absolute -right-8 -top-8 h-28 w-28 rounded-full border border-white/10" />
              <span className="absolute -right-1 -top-1 h-14 w-14 rounded-full bg-white/[0.05]" />
              <span className="absolute bottom-5 right-6 text-7xl font-black leading-none text-white/[0.04]">
                0{index + 1}
              </span>
              <div className="relative flex h-full flex-col">
                <div className="mb-10 flex items-center justify-between">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-black/20 ring-1 ring-white/10">
                    <AchievementIcon size={21} strokeWidth={1.8} />
                  </div>
                  <p className="text-xs font-bold uppercase tracking-[0.2em] text-white/45">
                    {achievement.year}
                  </p>
                </div>
                <p className="mb-4 text-xs font-bold uppercase tracking-[0.2em]">
                  {getAchievementBadge(achievement.type)}
                </p>
                <h3 className="max-w-[15rem] text-2xl font-semibold leading-tight text-white">
                  {achievement.title}
                </h3>
              </div>
            </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
