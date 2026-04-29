import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Flame, Target, Zap, ChevronRight, TrendingUp, Award, Sparkles } from 'lucide-react';

interface HomeDashboardProps {
  userData: any;
}

const HomeDashboard = ({ userData }: HomeDashboardProps) => {
  const [energyLevel, setEnergyLevel] = useState<'low' | 'medium' | 'high'>('medium');
  const [dailyScore, setDailyScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [xp, setXp] = useState(0);
  const [level, setLevel] = useState(1);

  useEffect(() => {
    const saved = localStorage.getItem('levelup_progress');
    if (saved) {
      const data = JSON.parse(saved);
      setStreak(data.streak || 0);
      setXp(data.xp || 0);
      setLevel(data.level || 1);
      setDailyScore(data.dailyScore || 0);
    }
  }, []);

  const missions = [
    { id: 1, title: '30 min Deep Work Session', xp: 50, type: 'focus', completed: false },
    { id: 2, title: 'Complete 1 Coding Problem', xp: 30, type: 'skill', completed: false },
    { id: 3, title: 'Review Yesterday\'s Progress', xp: 20, type: 'reflection', completed: false },
    { id: 4, title: '15 min Exercise or Walk', xp: 25, type: 'health', completed: false },
  ].filter((m, i) => energyLevel === 'high' || i < 2);

  const guardianLevel = Math.floor(level / 5) + 1;
  const guardianStage = ['Seedling', 'Sprout', 'Warrior', 'Champion', 'Legend'][Math.min(guardianLevel - 1, 4)];

  return (
    <div className="min-h-screen bg-[#0F0F12] text-white pb-24 overflow-y-auto">
      <div className="p-6 space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl mb-1">Welcome back!</h1>
            <p className="text-white/60">Let's make today count</p>
          </div>
          <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#00F5FF] to-[#FF2E9A] flex items-center justify-center">
            {userData?.archetype?.name?.charAt(0) || 'L'}
          </div>
        </div>

        <div className="p-6 rounded-3xl bg-white/5 backdrop-blur-xl border border-white/10 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-[#00F5FF]/10 to-[#FF2E9A]/10" />
          <div className="relative">
            <div className="flex items-center justify-between mb-4">
              <span className="text-white/60">Daily Focus Score</span>
              <span className="text-2xl">{dailyScore}%</span>
            </div>
            <div className="relative w-48 h-48 mx-auto">
              <svg className="w-full h-full -rotate-90">
                <circle
                  cx="96"
                  cy="96"
                  r="88"
                  fill="none"
                  stroke="rgba(255,255,255,0.1)"
                  strokeWidth="12"
                />
                <motion.circle
                  cx="96"
                  cy="96"
                  r="88"
                  fill="none"
                  stroke="url(#gradient)"
                  strokeWidth="12"
                  strokeLinecap="round"
                  strokeDasharray={`${2 * Math.PI * 88}`}
                  initial={{ strokeDashoffset: 2 * Math.PI * 88 }}
                  animate={{ strokeDashoffset: 2 * Math.PI * 88 * (1 - dailyScore / 100) }}
                  transition={{ duration: 1, ease: 'easeOut' }}
                />
                <defs>
                  <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#00F5FF" />
                    <stop offset="100%" stopColor="#FF2E9A" />
                  </linearGradient>
                </defs>
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <div className="text-5xl mb-1">{dailyScore}</div>
                <div className="text-sm text-white/60">Focus Score</div>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="p-4 rounded-2xl bg-white/5 backdrop-blur-xl border border-white/10">
            <div className="flex items-center gap-2 mb-2">
              <Flame className="w-5 h-5 text-[#FF2E9A]" />
              <span className="text-white/60 text-sm">Streak</span>
            </div>
            <div className="text-3xl">{streak} days</div>
          </div>
          <div className="p-4 rounded-2xl bg-white/5 backdrop-blur-xl border border-white/10">
            <div className="flex items-center gap-2 mb-2">
              <Award className="w-5 h-5 text-[#00F5FF]" />
              <span className="text-white/60 text-sm">Level</span>
            </div>
            <div className="text-3xl">{level}</div>
          </div>
        </div>

        <div className="p-6 rounded-3xl bg-white/5 backdrop-blur-xl border border-white/10">
          <h3 className="mb-4 flex items-center gap-2">
            <Zap className="w-5 h-5 text-[#FFD60A]" />
            How's your energy today?
          </h3>
          <div className="grid grid-cols-3 gap-3">
            {(['low', 'medium', 'high'] as const).map((level) => (
              <button
                key={level}
                onClick={() => setEnergyLevel(level)}
                className={`p-3 rounded-xl backdrop-blur-xl border transition-all capitalize ${
                  energyLevel === level
                    ? 'bg-white/15 border-[#FFD60A] shadow-[0_0_20px_rgba(255,214,10,0.3)]'
                    : 'bg-white/5 border-white/10 hover:bg-white/10'
                }`}
              >
                {level}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="flex items-center gap-2">
              <Target className="w-5 h-5 text-[#00F5FF]" />
              Today's Missions
            </h3>
            <span className="text-sm text-white/60">{missions.length} tasks</span>
          </div>
          {missions.map((mission, index) => (
            <motion.div
              key={mission.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              className="p-4 rounded-2xl bg-white/5 backdrop-blur-xl border border-white/10 flex items-center justify-between hover:bg-white/10 transition-all cursor-pointer group"
            >
              <div className="flex items-center gap-3">
                <div className="w-6 h-6 rounded-full border-2 border-white/30 group-hover:border-[#00F5FF] transition-colors" />
                <div>
                  <div className="mb-1">{mission.title}</div>
                  <div className="text-xs text-white/50">+{mission.xp} XP</div>
                </div>
              </div>
              <ChevronRight className="w-5 h-5 text-white/30 group-hover:text-[#00F5FF] transition-colors" />
            </motion.div>
          ))}
        </div>

        <div className="p-6 rounded-3xl bg-gradient-to-br from-[#9D4EDD]/20 to-[#FF2E9A]/20 backdrop-blur-xl border border-white/10 relative overflow-hidden">
          <div className="absolute top-4 right-4">
            <Sparkles className="w-6 h-6 text-[#FFD60A]" />
          </div>
          <div className="space-y-2 mb-4">
            <div className="text-sm text-white/60">Your Guardian</div>
            <div className="text-2xl">{guardianStage}</div>
            <div className="text-sm text-white/70">Level {guardianLevel}</div>
          </div>
          <div className="h-2 bg-white/10 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-[#9D4EDD] to-[#FF2E9A]"
              style={{ width: `${(xp % 100)}%` }}
            />
          </div>
          <div className="text-xs text-white/50 mt-2">{xp % 100} / 100 XP to next evolution</div>
        </div>

        <div className="p-6 rounded-3xl bg-white/5 backdrop-blur-xl border border-white/10">
          <div className="flex items-center justify-between mb-4">
            <h3>Smart Daily Guidance</h3>
            <span className="text-xs px-3 py-1 rounded-full bg-gradient-to-r from-[#00F5FF]/20 to-[#FF2E9A]/20 border border-[#00F5FF]/30">
              Prime
            </span>
          </div>
          <p className="text-white/70 mb-4">
            Based on your {userData?.archetype?.name} profile and {energyLevel} energy: Start with a 25-minute deep work session on your top priority.
          </p>
          <button className="w-full p-4 rounded-xl bg-gradient-to-r from-[#00F5FF] to-[#FF2E9A] hover:scale-[1.02] transition-transform flex items-center justify-center gap-2">
            <TrendingUp className="w-5 h-5" />
            View Full Roadmap
          </button>
        </div>

        <div className="text-center text-white/40 text-sm italic py-4">
          "Do Something. Do Anything. Keep Moving."
        </div>
      </div>
    </div>
  );
};

export default HomeDashboard;
