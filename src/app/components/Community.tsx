import { motion } from 'motion/react';
import { Users, Zap, Trophy, Target, MessageCircle, UserPlus } from 'lucide-react';

const Community = () => {
  const squads = [
    {
      id: 1,
      name: 'Morning Warriors',
      members: 24,
      focus: 'Early morning deep work',
      matchScore: 95,
      color: '#00F5FF'
    },
    {
      id: 2,
      name: 'Code Grind Squad',
      members: 31,
      focus: 'Competitive programming',
      matchScore: 88,
      color: '#06FFA5'
    },
    {
      id: 3,
      name: 'JEE Strivers',
      members: 18,
      focus: 'JEE preparation',
      matchScore: 76,
      color: '#FFD60A'
    },
  ];

  const focusCircles = [
    { name: 'Rohan K.', status: 'In deep work', duration: '45 min', avatar: 'R', color: '#FF2E9A' },
    { name: 'Priya S.', status: 'On a 12-day streak', duration: 'Active', avatar: 'P', color: '#9D4EDD' },
    { name: 'Arjun M.', status: 'Completed 3 tasks', duration: 'Today', avatar: 'A', color: '#00F5FF' },
    { name: 'Meera D.', status: 'Working on DSA', duration: '28 min', avatar: 'M', color: '#06FFA5' },
  ];

  const challenges = [
    {
      id: 1,
      title: '7-Day Lock In Challenge',
      participants: 145,
      prize: '500 XP',
      endsIn: '3 days',
      color: '#FF2E9A'
    },
    {
      id: 2,
      title: 'Consistency Sprint',
      participants: 89,
      prize: 'Elite Badge',
      endsIn: '1 week',
      color: '#00F5FF'
    },
  ];

  return (
    <div className="min-h-screen bg-[#0F0F12] text-white pb-24 overflow-y-auto">
      <div className="p-6 space-y-6">
        <div className="text-center">
          <h1 className="text-2xl mb-2">Community</h1>
          <p className="text-white/60">Find your accountability squad</p>
        </div>

        <div className="p-6 rounded-3xl bg-gradient-to-br from-[#00F5FF]/10 to-[#FF2E9A]/10 backdrop-blur-xl border border-[#00F5FF]/20">
          <div className="flex items-center justify-between mb-4">
            <div>
              <div className="text-sm text-white/60 mb-1">Smart Match</div>
              <div className="text-xl">Based on your profile</div>
            </div>
            <div className="px-3 py-1 rounded-full bg-gradient-to-r from-[#00F5FF]/20 to-[#FF2E9A]/20 border border-[#00F5FF]/30 text-xs">
              Prime Feature
            </div>
          </div>
          <p className="text-sm text-white/70">
            We match you with people who share your goals, work patterns, and motivational style.
          </p>
        </div>

        <div className="space-y-4">
          <h3 className="flex items-center gap-2">
            <Users className="w-5 h-5 text-[#00F5FF]" />
            Recommended Squads
          </h3>
          {squads.map((squad, index) => (
            <motion.div
              key={squad.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="p-5 rounded-2xl bg-white/5 backdrop-blur-xl border border-white/10 hover:bg-white/10 transition-all cursor-pointer"
            >
              <div className="flex items-start justify-between mb-3">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <div
                      className="w-3 h-3 rounded-full"
                      style={{ backgroundColor: squad.color }}
                    />
                    <h4>{squad.name}</h4>
                  </div>
                  <p className="text-sm text-white/60 mb-2">{squad.focus}</p>
                  <div className="text-xs text-white/50">{squad.members} active members</div>
                </div>
                <div className="text-right">
                  <div className="text-2xl mb-1" style={{ color: squad.color }}>
                    {squad.matchScore}%
                  </div>
                  <div className="text-xs text-white/50">Match</div>
                </div>
              </div>
              <button className="w-full p-3 rounded-xl bg-gradient-to-r from-[#00F5FF]/20 to-[#FF2E9A]/20 border border-[#00F5FF]/30 hover:border-[#00F5FF]/50 transition-all flex items-center justify-center gap-2">
                <UserPlus className="w-4 h-4" />
                Join Squad
              </button>
            </motion.div>
          ))}
        </div>

        <div className="space-y-4">
          <h3 className="flex items-center gap-2">
            <Zap className="w-5 h-5 text-[#FFD60A]" />
            Focus Circles (Live)
          </h3>
          <div className="space-y-3">
            {focusCircles.map((person, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                className="p-4 rounded-2xl bg-white/5 backdrop-blur-xl border border-white/10 flex items-center gap-4 hover:bg-white/10 transition-all cursor-pointer"
              >
                <div
                  className="w-12 h-12 rounded-full flex items-center justify-center text-lg"
                  style={{
                    background: `linear-gradient(135deg, ${person.color}, ${person.color}80)`
                  }}
                >
                  {person.avatar}
                </div>
                <div className="flex-1">
                  <div className="mb-1">{person.name}</div>
                  <div className="text-sm text-white/60">{person.status}</div>
                </div>
                <div className="text-xs text-white/50">{person.duration}</div>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="space-y-4">
          <h3 className="flex items-center gap-2">
            <Trophy className="w-5 h-5 text-[#FF2E9A]" />
            Active Challenges
          </h3>
          {challenges.map((challenge, index) => (
            <motion.div
              key={challenge.id}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1 }}
              className="p-6 rounded-3xl backdrop-blur-xl border relative overflow-hidden"
              style={{
                background: `linear-gradient(135deg, ${challenge.color}15, transparent)`,
                borderColor: `${challenge.color}30`
              }}
            >
              <div className="absolute top-4 right-4 text-xs px-3 py-1 rounded-full bg-white/10 border border-white/20">
                {challenge.endsIn}
              </div>
              <h4 className="mb-2">{challenge.title}</h4>
              <p className="text-sm text-white/60 mb-4">{challenge.participants} participants</p>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Trophy className="w-5 h-5" style={{ color: challenge.color }} />
                  <span className="text-sm">Prize: {challenge.prize}</span>
                </div>
                <button className="px-4 py-2 rounded-xl bg-white/10 hover:bg-white/15 transition-all border border-white/20">
                  Join
                </button>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="p-6 rounded-3xl bg-white/5 backdrop-blur-xl border border-white/10">
          <div className="flex items-center gap-3 mb-4">
            <MessageCircle className="w-6 h-6 text-[#9D4EDD]" />
            <h3>Study Pods</h3>
          </div>
          <p className="text-sm text-white/60 mb-4">
            Join live study sessions with peers working on similar goals. Co-work, stay accountable, build momentum together.
          </p>
          <button className="w-full p-4 rounded-xl bg-gradient-to-r from-[#9D4EDD]/20 to-[#FF2E9A]/20 border border-[#9D4EDD]/30 hover:border-[#9D4EDD]/50 transition-all flex items-center justify-center gap-2">
            <Target className="w-5 h-5" />
            Find Study Pod
          </button>
        </div>

        <div className="p-6 rounded-3xl bg-gradient-to-br from-[#06FFA5]/10 to-[#00F5FF]/10 backdrop-blur-xl border border-[#06FFA5]/20">
          <div className="text-center space-y-3">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-br from-[#06FFA5] to-[#00F5FF] mb-2">
              <Users className="w-8 h-8" />
            </div>
            <h3>Focus Battles</h3>
            <p className="text-sm text-white/70">
              Compete in real-time focus sessions with matched opponents. Most focused wins the XP.
            </p>
            <button className="mt-4 px-6 py-3 rounded-full bg-gradient-to-r from-[#06FFA5] to-[#00F5FF] hover:scale-105 transition-transform">
              Start Battle
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Community;
