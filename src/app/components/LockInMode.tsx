import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Play, Pause, RotateCcw, X, Volume2, Trophy, Flame, Zap } from 'lucide-react';

interface LockInModeProps {
  onClose: () => void;
}

const LockInMode = ({ onClose }: LockInModeProps) => {
  const [isRunning, setIsRunning] = useState(false);
  const [timeLeft, setTimeLeft] = useState(25 * 60);
  const [totalTime, setTotalTime] = useState(25 * 60);
  const [mode, setMode] = useState<'work' | 'break'>('work');
  const [focusStreak, setFocusStreak] = useState(0);
  const [xpEarned, setXpEarned] = useState(0);
  const [selectedSound, setSelectedSound] = useState('none');

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isRunning && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft(prev => {
          if (prev <= 1) {
            setIsRunning(false);
            handleSessionComplete();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isRunning, timeLeft]);

  const handleSessionComplete = () => {
    if (mode === 'work') {
      const xp = Math.floor(totalTime / 60) * 2;
      setXpEarned(xp);
      setFocusStreak(prev => prev + 1);

      const saved = localStorage.getItem('levelup_progress');
      const data = saved ? JSON.parse(saved) : {};
      localStorage.setItem('levelup_progress', JSON.stringify({
        ...data,
        xp: (data.xp || 0) + xp,
        focusSessions: (data.focusSessions || 0) + 1
      }));
    }
  };

  const toggleTimer = () => setIsRunning(!isRunning);

  const resetTimer = () => {
    setIsRunning(false);
    setTimeLeft(totalTime);
  };

  const setDuration = (minutes: number) => {
    setTotalTime(minutes * 60);
    setTimeLeft(minutes * 60);
    setIsRunning(false);
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const progress = ((totalTime - timeLeft) / totalTime) * 100;

  return (
    <div className="fixed inset-0 bg-[#0F0F12] z-50 flex flex-col">
      <div className="p-6 flex items-center justify-between border-b border-white/10">
        <h2 className="text-xl">LOCK IN Mode</h2>
        <button
          onClick={onClose}
          className="w-10 h-10 rounded-full bg-white/5 hover:bg-white/10 flex items-center justify-center transition-all"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      <div className="flex-1 flex flex-col items-center justify-center p-6 space-y-8">
        <div className="relative">
          <svg className="w-72 h-72 -rotate-90">
            <circle
              cx="144"
              cy="144"
              r="136"
              fill="none"
              stroke="rgba(255,255,255,0.05)"
              strokeWidth="8"
            />
            <motion.circle
              cx="144"
              cy="144"
              r="136"
              fill="none"
              stroke="url(#timerGradient)"
              strokeWidth="8"
              strokeLinecap="round"
              strokeDasharray={`${2 * Math.PI * 136}`}
              strokeDashoffset={2 * Math.PI * 136 * (1 - progress / 100)}
              className="drop-shadow-[0_0_20px_rgba(0,245,255,0.5)]"
            />
            <defs>
              <linearGradient id="timerGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#00F5FF" />
                <stop offset="100%" stopColor="#FF2E9A" />
              </linearGradient>
            </defs>
          </svg>

          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <div className="text-6xl mb-2 tabular-nums">{formatTime(timeLeft)}</div>
            <div className="text-sm text-white/50 uppercase tracking-wider">{mode} mode</div>
          </div>
        </div>

        <div className="flex gap-4">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={toggleTimer}
            className="w-16 h-16 rounded-full bg-gradient-to-br from-[#00F5FF] to-[#FF2E9A] flex items-center justify-center shadow-[0_0_30px_rgba(0,245,255,0.4)]"
          >
            {isRunning ? <Pause className="w-7 h-7" /> : <Play className="w-7 h-7 ml-1" />}
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={resetTimer}
            className="w-16 h-16 rounded-full bg-white/10 backdrop-blur-xl border border-white/20 flex items-center justify-center hover:bg-white/15 transition-all"
          >
            <RotateCcw className="w-6 h-6" />
          </motion.button>
        </div>

        <div className="grid grid-cols-4 gap-3 w-full max-w-md">
          {[15, 25, 45, 60].map(mins => (
            <button
              key={mins}
              onClick={() => setDuration(mins)}
              className={`p-3 rounded-xl backdrop-blur-xl border transition-all ${
                totalTime === mins * 60
                  ? 'bg-white/15 border-[#00F5FF] shadow-[0_0_15px_rgba(0,245,255,0.3)]'
                  : 'bg-white/5 border-white/10 hover:bg-white/10'
              }`}
            >
              {mins}m
            </button>
          ))}
        </div>

        <div className="grid grid-cols-3 gap-4 w-full max-w-md">
          <div className="p-4 rounded-2xl bg-white/5 backdrop-blur-xl border border-white/10 text-center">
            <Flame className="w-6 h-6 text-[#FF2E9A] mx-auto mb-2" />
            <div className="text-2xl mb-1">{focusStreak}</div>
            <div className="text-xs text-white/50">Streak</div>
          </div>
          <div className="p-4 rounded-2xl bg-white/5 backdrop-blur-xl border border-white/10 text-center">
            <Trophy className="w-6 h-6 text-[#FFD60A] mx-auto mb-2" />
            <div className="text-2xl mb-1">{xpEarned}</div>
            <div className="text-xs text-white/50">XP Today</div>
          </div>
          <div className="p-4 rounded-2xl bg-white/5 backdrop-blur-xl border border-white/10 text-center">
            <Zap className="w-6 h-6 text-[#00F5FF] mx-auto mb-2" />
            <div className="text-2xl mb-1">Elite</div>
            <div className="text-xs text-white/50">League</div>
          </div>
        </div>

        <div className="w-full max-w-md p-6 rounded-3xl bg-white/5 backdrop-blur-xl border border-white/10">
          <div className="flex items-center gap-2 mb-4">
            <Volume2 className="w-5 h-5 text-white/60" />
            <span className="text-sm text-white/60">Ambient Sounds</span>
          </div>
          <div className="grid grid-cols-3 gap-2">
            {['none', 'rain', 'cafe', 'forest', 'ocean', 'lofi'].map(sound => (
              <button
                key={sound}
                onClick={() => setSelectedSound(sound)}
                className={`p-2 rounded-lg backdrop-blur-xl border transition-all text-sm capitalize ${
                  selectedSound === sound
                    ? 'bg-white/15 border-[#9D4EDD] shadow-[0_0_15px_rgba(157,78,221,0.2)]'
                    : 'bg-white/5 border-white/10 hover:bg-white/10'
                }`}
              >
                {sound}
              </button>
            ))}
          </div>
        </div>

        <div className="p-4 rounded-2xl bg-gradient-to-r from-[#00F5FF]/10 to-[#FF2E9A]/10 backdrop-blur-xl border border-[#00F5FF]/20 max-w-md">
          <p className="text-sm text-center text-white/70">
            <span className="text-[#00F5FF]">Pro Tip:</span> Your phone is now in distraction block mode. Stay focused to earn 2x XP!
          </p>
        </div>
      </div>
    </div>
  );
};

export default LockInMode;
