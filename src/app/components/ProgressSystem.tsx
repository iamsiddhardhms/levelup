import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Trophy, Award, TrendingUp, Zap, Target, Crown, Star } from 'lucide-react';

const ProgressSystem = () => {
  const [xp, setXp] = useState(0);
  const [level, setLevel] = useState(1);
  const [badges, setBadges] = useState<string[]>([]);
  const [weeklyStreak, setWeeklyStreak] = useState(0);

  useEffect(() => {
    const saved = localStorage.getItem('levelup_progress');
    if (saved) {
      const data = JSON.parse(saved);
      setXp(data.xp || 0);
      setLevel(data.level || 1);
      setBadges(data.badges || []);
      setWeeklyStreak(data.weeklyStreak || 0);
    }
  }, []);

  const levels = [
    { name: 'Explorer', min: 0, max: 100, color: '#00F5FF' },
    { name: 'Builder', min: 100, max: 300, color: '#06FFA5' },
    { name: 'Warrior', min: 300, max: 600, color: '#FFD60A' },
    { name: 'Master', min: 600, max: 1000, color: '#FF2E9A' },
    { name: 'Sovereign', min: 1000, max: Infinity, color: '#9D4EDD' },
  ];

  const currentLevelData = levels.find(l => xp >= l.min && xp < l.max) || levels[0];
  const nextLevelData = levels[levels.indexOf(currentLevelData) + 1] || currentLevelData;
  const progressInLevel = ((xp - currentLevelData.min) / (currentLevelData.max - currentLevelData.min)) * 100;

  const availableBadges = [
    { id: 'first_session', name: 'First Session', icon: Star, unlocked: true },
    { id: '7_day_streak', name: '7-Day Warrior', icon: Trophy, unlocked: weeklyStreak >= 7 },
    { id: '100xp', name: 'Century Club', icon: Award, unlocked: xp >= 100 },
    { id: 'early_bird', name: 'Early Bird', icon: Zap, unlocked: false },
    { id: 'night_owl', name: 'Night Owl', icon: Crown, unlocked: false },
    { id: 'consistency_king', name: 'Consistency King', icon: Target, unlocked: weeklyStreak >= 30 },
  ];

  const weeklyData = [
    { day: 'Mon', value: 80 },
    { day: 'Tue', value: 65 },
    { day: 'Wed', value: 90 },
    { day: 'Thu', value: 45 },
    { day: 'Fri', value: 75 },
    { day: 'Sat', value: 60 },
    { day: 'Sun', value: 30 },
  ];

  const maxValue = Math.max(...weeklyData.map(d => d.value));

  return (
    <div className="min-h-screen bg-[#0F0F12] text-white pb-24 overflow-y-auto">
      <div className="p-6 space-y-6">
        <div className="text-center">
          <h1 className="text-2xl mb-2">Your Progress</h1>
          <p className="text-white/60">Track your growth journey</p>
        </div>

        <div className="p-8 rounded-3xl bg-white/5 backdrop-blur-xl border border-white/10 relative overflow-hidden">
          <div
            className="absolute inset-0 opacity-10"
            style={{
              background: `linear-gradient(135deg, ${currentLevelData.color}, transparent)`
            }}
          />
          <div className="relative space-y-4">
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-20 h-20 rounded-full mb-4"
                style={{
                  background: `linear-gradient(135deg, ${currentLevelData.color}, ${currentLevelData.color}80)`,
                  boxShadow: `0 0 40px ${currentLevelData.color}60`
                }}
              >
                <Crown className="w-10 h-10" />
              </div>
              <div className="text-3xl mb-2">{currentLevelData.name}</div>
              <div className="text-white/60">Level {level}</div>
            </div>

            <div>
              <div className="flex justify-between text-sm mb-2">
                <span className="text-white/60">Progress to {nextLevelData.name}</span>
                <span className="text-white/60">{xp} / {currentLevelData.max} XP</span>
              </div>
              <div className="h-3 bg-white/10 rounded-full overflow-hidden">
                <motion.div
                  className="h-full rounded-full"
                  style={{
                    background: `linear-gradient(90deg, ${currentLevelData.color}, ${nextLevelData.color})`
                  }}
                  initial={{ width: 0 }}
                  animate={{ width: `${progressInLevel}%` }}
                  transition={{ duration: 1, ease: 'easeOut' }}
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 pt-4">
              <div className="text-center p-4 rounded-2xl bg-white/5 border border-white/10">
                <div className="text-3xl mb-1">{xp}</div>
                <div className="text-sm text-white/60">Total XP</div>
              </div>
              <div className="text-center p-4 rounded-2xl bg-white/5 border border-white/10">
                <div className="text-3xl mb-1">{weeklyStreak}</div>
                <div className="text-sm text-white/60">Day Streak</div>
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <h3 className="flex items-center gap-2">
            <Trophy className="w-5 h-5 text-[#FFD60A]" />
            Badges & Achievements
          </h3>
          <div className="grid grid-cols-3 gap-3">
            {availableBadges.map((badge, index) => (
              <motion.div
                key={badge.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.1 }}
                className={`p-4 rounded-2xl backdrop-blur-xl border text-center ${
                  badge.unlocked
                    ? 'bg-white/10 border-white/20'
                    : 'bg-white/5 border-white/10 opacity-50'
                }`}
              >
                <badge.icon
                  className="w-8 h-8 mx-auto mb-2"
                  style={{ color: badge.unlocked ? '#FFD60A' : '#666' }}
                />
                <div className="text-xs">{badge.name}</div>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="space-y-4">
          <h3 className="flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-[#00F5FF]" />
            Weekly Activity
          </h3>
          <div className="p-6 rounded-3xl bg-white/5 backdrop-blur-xl border border-white/10">
            <div className="flex items-end justify-between h-40 gap-2">
              {weeklyData.map((day, index) => (
                <div key={day.day} className="flex-1 flex flex-col items-center gap-2">
                  <motion.div
                    className="w-full rounded-t-lg bg-gradient-to-t from-[#00F5FF] to-[#FF2E9A]"
                    style={{ height: `${(day.value / maxValue) * 100}%` }}
                    initial={{ height: 0 }}
                    animate={{ height: `${(day.value / maxValue) * 100}%` }}
                    transition={{ delay: index * 0.1, duration: 0.5 }}
                  />
                  <div className="text-xs text-white/60">{day.day}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="p-6 rounded-3xl bg-gradient-to-br from-[#9D4EDD]/20 to-[#FF2E9A]/20 backdrop-blur-xl border border-white/10">
          <h3 className="mb-4">Guardian Evolution</h3>
          <div className="space-y-3">
            {['Seedling', 'Sprout', 'Warrior', 'Champion', 'Legend'].map((stage, index) => {
              const isUnlocked = level >= (index + 1) * 5;
              const isCurrent = level >= (index + 1) * 5 && level < (index + 2) * 5;
              return (
                <div
                  key={stage}
                  className={`flex items-center gap-3 p-3 rounded-xl ${
                    isCurrent
                      ? 'bg-white/15 border border-[#9D4EDD]'
                      : isUnlocked
                      ? 'bg-white/10'
                      : 'bg-white/5 opacity-50'
                  }`}
                >
                  <div
                    className={`w-10 h-10 rounded-full flex items-center justify-center ${
                      isUnlocked
                        ? 'bg-gradient-to-br from-[#9D4EDD] to-[#FF2E9A]'
                        : 'bg-white/10'
                    }`}
                  >
                    {isUnlocked ? '✓' : '🔒'}
                  </div>
                  <div className="flex-1">
                    <div className="mb-1">{stage}</div>
                    <div className="text-xs text-white/50">Level {(index + 1) * 5}+</div>
                  </div>
                  {isCurrent && (
                    <div className="text-xs px-3 py-1 rounded-full bg-[#9D4EDD]/30 border border-[#9D4EDD]">
                      Current
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        <div className="p-6 rounded-3xl bg-white/5 backdrop-blur-xl border border-white/10">
          <h3 className="mb-4">Strengths & Insights</h3>
          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-white/70">Consistency Score</span>
              <span className="text-[#06FFA5]">87%</span>
            </div>
            <div className="h-2 bg-white/10 rounded-full overflow-hidden">
              <div className="h-full w-[87%] bg-gradient-to-r from-[#06FFA5] to-[#00F5FF] rounded-full" />
            </div>

            <div className="flex justify-between items-center pt-2">
              <span className="text-white/70">Focus Quality</span>
              <span className="text-[#FFD60A]">72%</span>
            </div>
            <div className="h-2 bg-white/10 rounded-full overflow-hidden">
              <div className="h-full w-[72%] bg-gradient-to-r from-[#FFD60A] to-[#FF2E9A] rounded-full" />
            </div>

            <div className="flex justify-between items-center pt-2">
              <span className="text-white/70">Growth Momentum</span>
              <span className="text-[#9D4EDD]">94%</span>
            </div>
            <div className="h-2 bg-white/10 rounded-full overflow-hidden">
              <div className="h-full w-[94%] bg-gradient-to-r from-[#9D4EDD] to-[#00F5FF] rounded-full" />
            </div>
          </div>
        </div>

        <div className="p-6 rounded-3xl bg-gradient-to-br from-[#00F5FF]/10 to-[#FF2E9A]/10 backdrop-blur-xl border border-[#00F5FF]/20">
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#00F5FF] to-[#FF2E9A] flex items-center justify-center flex-shrink-0">
              <Star className="w-5 h-5" />
            </div>
            <div>
              <div className="mb-2">Reality Check</div>
              <p className="text-sm text-white/70">
                You're in the top 15% of users for consistency this week. Your focus sessions are up 23% from last week. Keep building momentum!
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProgressSystem;
