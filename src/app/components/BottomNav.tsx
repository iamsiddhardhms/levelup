import { motion } from 'motion/react';
import { Home, Lock, TrendingUp, MessageSquare, Users } from 'lucide-react';

interface BottomNavProps {
  active: string;
  onNavigate: (screen: string) => void;
}

const BottomNav = ({ active, onNavigate }: BottomNavProps) => {
  const navItems = [
    { id: 'home', icon: Home, label: 'Home' },
    { id: 'lockin', icon: Lock, label: 'Lock In' },
    { id: 'progress', icon: TrendingUp, label: 'Progress' },
    { id: 'coach', icon: MessageSquare, label: 'Coach' },
    { id: 'community', icon: Users, label: 'Community' },
  ];

  return (
    <div className="fixed bottom-0 left-0 right-0 z-40">
      <div className="max-w-2xl mx-auto px-6 pb-6">
        <div className="relative">
          <div className="absolute inset-0 bg-gradient-to-r from-[#00F5FF]/20 via-[#9D4EDD]/20 to-[#FF2E9A]/20 rounded-full blur-xl" />
          <div className="relative flex items-center justify-around p-2 rounded-full bg-[#1A1A1F]/90 backdrop-blur-2xl border border-white/10 shadow-[0_0_40px_rgba(0,0,0,0.5)]">
            {navItems.map((item) => {
              const isActive = active === item.id;
              return (
                <motion.button
                  key={item.id}
                  onClick={() => onNavigate(item.id)}
                  className="relative flex flex-col items-center gap-1 p-3 rounded-full transition-all"
                  whileTap={{ scale: 0.9 }}
                >
                  {isActive && (
                    <motion.div
                      layoutId="activeTab"
                      className="absolute inset-0 bg-gradient-to-br from-[#00F5FF]/20 to-[#FF2E9A]/20 rounded-full border border-[#00F5FF]/30"
                      transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                    />
                  )}
                  <item.icon
                    className={`w-6 h-6 relative z-10 transition-colors ${
                      isActive ? 'text-[#00F5FF]' : 'text-white/50'
                    }`}
                  />
                  <span
                    className={`text-[10px] relative z-10 transition-colors ${
                      isActive ? 'text-white' : 'text-white/50'
                    }`}
                  >
                    {item.label}
                  </span>
                  {isActive && (
                    <motion.div
                      className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-gradient-to-r from-[#00F5FF] to-[#FF2E9A]"
                      layoutId="indicator"
                    />
                  )}
                </motion.button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

export default BottomNav;
