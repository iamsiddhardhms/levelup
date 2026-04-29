import { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import OnboardingFlow from './components/OnboardingFlow';
import HomeDashboard from './components/HomeDashboard';
import LockInMode from './components/LockInMode';
import AICoach from './components/AICoach';
import ProgressSystem from './components/ProgressSystem';
import Community from './components/Community';
import BottomNav from './components/BottomNav';

export default function App() {
  const [hasCompletedOnboarding, setHasCompletedOnboarding] = useState(false);
  const [userData, setUserData] = useState<any>(null);
  const [currentScreen, setCurrentScreen] = useState('home');
  const [showLockIn, setShowLockIn] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem('levelup_user');
    if (saved) {
      const data = JSON.parse(saved);
      setUserData(data);
      setHasCompletedOnboarding(true);
    }
  }, []);

  const handleOnboardingComplete = (data: any) => {
    setUserData(data);
    setHasCompletedOnboarding(true);
    localStorage.setItem('levelup_user', JSON.stringify(data));

    localStorage.setItem('levelup_progress', JSON.stringify({
      xp: 10,
      level: 1,
      streak: 0,
      dailyScore: 0,
      focusSessions: 0,
      badges: [],
      weeklyStreak: 0
    }));
  };

  const handleNavigate = (screen: string) => {
    if (screen === 'lockin') {
      setShowLockIn(true);
    } else {
      setCurrentScreen(screen);
    }
  };

  if (!hasCompletedOnboarding) {
    return <OnboardingFlow onComplete={handleOnboardingComplete} />;
  }

  const renderScreen = () => {
    switch (currentScreen) {
      case 'home':
        return <HomeDashboard userData={userData} />;
      case 'progress':
        return <ProgressSystem />;
      case 'coach':
        return <AICoach userData={userData} />;
      case 'community':
        return <Community />;
      default:
        return <HomeDashboard userData={userData} />;
    }
  };

  return (
    <div className="size-full bg-[#0F0F12] relative">
      <AnimatePresence mode="wait">
        <motion.div
          key={currentScreen}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.2 }}
          className="size-full"
        >
          {renderScreen()}
        </motion.div>
      </AnimatePresence>

      <BottomNav active={currentScreen} onNavigate={handleNavigate} />

      <AnimatePresence>
        {showLockIn && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.2 }}
          >
            <LockInMode onClose={() => setShowLockIn(false)} />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}