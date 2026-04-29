import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Send, Sparkles, Target, TrendingUp, Calendar } from 'lucide-react';

interface AICoachProps {
  userData: any;
}

const AICoach = ({ userData }: AICoachProps) => {
  const [messages, setMessages] = useState<Array<{ role: 'user' | 'assistant'; content: string }>>([
    {
      role: 'assistant',
      content: `Hey ${userData?.archetype?.name || 'there'}! I'm your private execution strategist. I'm here to help you break down goals, recover from setbacks, and plan your next best move. What's on your mind?`
    }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const quickActions = [
    { icon: Target, label: 'Break down a goal', prompt: 'Help me break down my goal into actionable steps' },
    { icon: TrendingUp, label: 'Recover from drift', prompt: 'I\'ve been inconsistent lately. Help me get back on track.' },
    { icon: Calendar, label: 'Plan my week', prompt: 'Help me plan an effective week based on my energy and goals' },
    { icon: Sparkles, label: 'Next best action', prompt: 'What should I focus on right now?' },
  ];

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const generateResponse = (userMessage: string) => {
    const lower = userMessage.toLowerCase();

    if (lower.includes('goal') || lower.includes('break down')) {
      return "Let's break this down into concrete steps:\n\n1. **Clarify the outcome**: What does success look like?\n2. **Find the smallest next action**: What's the tiniest step you can take today?\n3. **Set a constraint**: Pick ONE thing to focus on first.\n4. **Schedule it**: When exactly will you do it?\n\nWhat specific goal do you want to tackle?";
    }

    if (lower.includes('inconsistent') || lower.includes('drift') || lower.includes('back on track')) {
      return `I see you're dealing with inconsistency - that's totally normal for ${userData?.archetype?.name || 'your'}s. Here's the reset protocol:\n\n✓ **No guilt, just data**: What broke the pattern?\n✓ **Shrink the comeback**: Don't try to make up for lost time. Just do 10 minutes today.\n✓ **Change the trigger**: If your old system failed, we need a new entry point.\n\nWhat specific area has been slipping?`;
    }

    if (lower.includes('week') || lower.includes('plan')) {
      return `Perfect! Let's design your week based on your ${userData?.energyRhythm || 'energy rhythm'}:\n\n**High Energy Days**: Deep work on your toughest problems\n**Medium Energy**: Skill building, practice, execution\n**Low Energy**: Review, planning, light learning\n\nBased on your goals (${userData?.careerGoals?.[0] || 'your focus'}), I'd suggest:\n- 3 deep work blocks on priority #1\n- 2 skill sessions\n- 1 review/reflection\n\nWant me to map this to specific days?`;
    }

    if (lower.includes('next') || lower.includes('now') || lower.includes('focus')) {
      const time = new Date().getHours();
      const timeOfDay = time < 12 ? 'morning' : time < 17 ? 'afternoon' : 'evening';

      return `Right now (${timeOfDay}), here's what I recommend:\n\n**Immediate action**: Start a 25-minute Lock In session on your #1 priority (${userData?.careerGoals?.[0]?.replace('_', ' ') || 'your main goal'}).\n\n**Why**: Your energy is workable, and momentum > perfection. Don't overthink it - just start.\n\n**After this**: You'll have earned a break and can reassess. Want to Lock In now?`;
    }

    return `Great question! As a ${userData?.archetype?.name || 'Builder'}, you work best when you have clarity and structure. Let me help you with that.\n\nCould you be more specific about what you'd like help with? I can:\n- Break down big goals into steps\n- Help you recover from inconsistency\n- Plan your week/day strategically\n- Suggest your next best action`;
  };

  const handleSend = () => {
    if (!input.trim()) return;

    setMessages(prev => [...prev, { role: 'user', content: input }]);
    setInput('');
    setIsTyping(true);

    setTimeout(() => {
      const response = generateResponse(input);
      setMessages(prev => [...prev, { role: 'assistant', content: response }]);
      setIsTyping(false);
    }, 1000 + Math.random() * 1000);
  };

  const handleQuickAction = (prompt: string) => {
    setInput(prompt);
  };

  return (
    <div className="min-h-screen bg-[#0F0F12] text-white flex flex-col pb-24">
      <div className="p-6 border-b border-white/10 bg-[#0F0F12]/80 backdrop-blur-xl sticky top-0 z-10">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#9D4EDD] to-[#FF2E9A] flex items-center justify-center">
            <Sparkles className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-xl">AI Discipline Coach</h2>
            <p className="text-sm text-white/50">Your private execution strategist</p>
          </div>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-6 space-y-4">
        <AnimatePresence>
          {messages.map((message, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className={`max-w-[80%] p-4 rounded-2xl backdrop-blur-xl ${
                  message.role === 'user'
                    ? 'bg-gradient-to-br from-[#00F5FF]/20 to-[#FF2E9A]/20 border border-[#00F5FF]/30 ml-auto'
                    : 'bg-white/5 border border-white/10'
                }`}
              >
                <p className="whitespace-pre-line">{message.content}</p>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>

        {isTyping && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex justify-start"
          >
            <div className="max-w-[80%] p-4 rounded-2xl bg-white/5 backdrop-blur-xl border border-white/10">
              <div className="flex gap-2">
                <motion.div
                  className="w-2 h-2 rounded-full bg-white/50"
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ repeat: Infinity, duration: 0.6, delay: 0 }}
                />
                <motion.div
                  className="w-2 h-2 rounded-full bg-white/50"
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ repeat: Infinity, duration: 0.6, delay: 0.2 }}
                />
                <motion.div
                  className="w-2 h-2 rounded-full bg-white/50"
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ repeat: Infinity, duration: 0.6, delay: 0.4 }}
                />
              </div>
            </div>
          </motion.div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {messages.length <= 1 && (
        <div className="px-6 pb-4 space-y-3">
          <p className="text-sm text-white/50 text-center">Quick Actions</p>
          <div className="grid grid-cols-2 gap-3">
            {quickActions.map((action, index) => (
              <motion.button
                key={index}
                onClick={() => handleQuickAction(action.prompt)}
                className="p-4 rounded-2xl bg-white/5 backdrop-blur-xl border border-white/10 hover:bg-white/10 transition-all text-left"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <action.icon className="w-5 h-5 text-[#00F5FF] mb-2" />
                <div className="text-sm">{action.label}</div>
              </motion.button>
            ))}
          </div>
        </div>
      )}

      <div className="p-6 border-t border-white/10 bg-[#0F0F12]/80 backdrop-blur-xl">
        <div className="flex gap-3">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSend()}
            placeholder="Ask anything about your goals, habits, or next steps..."
            className="flex-1 p-4 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-xl focus:border-[#00F5FF] focus:outline-none transition-all placeholder:text-white/30"
          />
          <motion.button
            onClick={handleSend}
            disabled={!input.trim()}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#00F5FF] to-[#FF2E9A] flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed shadow-[0_0_20px_rgba(0,245,255,0.3)]"
          >
            <Send className="w-5 h-5" />
          </motion.button>
        </div>
      </div>
    </div>
  );
};

export default AICoach;
