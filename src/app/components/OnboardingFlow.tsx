import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronRight, ChevronLeft, Sparkles, Target, Clock, Zap } from 'lucide-react';

interface OnboardingFlowProps {
  onComplete: (data: any) => void;
}

const OnboardingFlow = ({ onComplete }: OnboardingFlowProps) => {
  const [step, setStep] = useState(0);
  const [formData, setFormData] = useState({
    disciplineLevel: 5,
    motivationStyle: '',
    focusType: '',
    procrastinationTriggers: [] as string[],
    stressResponse: '',
    energyRhythm: '',
    decisionStyle: '',
    learningStyle: '',
    careerGoals: [] as string[],
    examGoals: [] as string[],
    codingGoals: [] as string[],
    creatorGoals: [] as string[],
    skillGoals: '',
    longTermAmbition: '',
    dailySchedule: '',
    sleepPattern: '',
    studyHours: 4,
    distractions: [] as string[],
    energyHighs: '',
    energyLows: '',
    inconsistencyLevel: 5,
    focusIssues: [] as string[],
    fakeProgressPatterns: [] as string[],
    scatteredApps: [] as string[],
  });

  const updateField = (field: string, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const toggleArrayItem = (field: string, item: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: (prev[field as keyof typeof prev] as string[]).includes(item)
        ? (prev[field as keyof typeof prev] as string[]).filter((i: string) => i !== item)
        : [...(prev[field as keyof typeof prev] as string[]), item]
    }));
  };

  const getArchetype = () => {
    const { disciplineLevel, inconsistencyLevel, motivationStyle } = formData;

    if (disciplineLevel >= 7 && inconsistencyLevel <= 3) return {
      name: 'Builder',
      desc: 'You have strong fundamentals. Ready to scale.',
      color: '#00F5FF'
    };
    if (disciplineLevel <= 4 && inconsistencyLevel >= 7) return {
      name: 'Drifter',
      desc: 'High potential, needs structure. Let\'s build your foundation.',
      color: '#FF2E9A'
    };
    if (motivationStyle === 'competition') return {
      name: 'Performer',
      desc: 'Competition drives you. Let\'s channel that energy.',
      color: '#06FFA5'
    };
    if (motivationStyle === 'purpose') return {
      name: 'Explorer',
      desc: 'Purpose-driven and curious. Let\'s align your actions.',
      color: '#9D4EDD'
    };
    return {
      name: 'Overthinker',
      desc: 'Analysis meets action. Time to execute.',
      color: '#FFD60A'
    };
  };

  const handleComplete = () => {
    const archetype = getArchetype();
    onComplete({ ...formData, archetype });
  };

  const renderStep = () => {
    switch (step) {
      case 0:
        return (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="space-y-6"
          >
            <div className="text-center space-y-3">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-br from-[#00F5FF] to-[#FF2E9A] mb-4">
                <Sparkles className="w-8 h-8 text-white" />
              </div>
              <h2 className="text-2xl">Identity Profile</h2>
              <p className="text-white/60">Let's understand how you work</p>
            </div>

            <div className="space-y-6">
              <div>
                <label className="block mb-3">Discipline Level (1-10)</label>
                <input
                  type="range"
                  min="1"
                  max="10"
                  value={formData.disciplineLevel}
                  onChange={(e) => updateField('disciplineLevel', parseInt(e.target.value))}
                  className="w-full h-2 rounded-full appearance-none cursor-pointer"
                  style={{
                    background: `linear-gradient(to right, #00F5FF ${formData.disciplineLevel * 10}%, rgba(255,255,255,0.1) ${formData.disciplineLevel * 10}%)`
                  }}
                />
                <div className="text-center mt-2 text-[#00F5FF] text-xl">{formData.disciplineLevel}</div>
              </div>

              <div>
                <label className="block mb-3">What motivates you most?</label>
                <div className="grid grid-cols-2 gap-3">
                  {['purpose', 'rewards', 'competition', 'pressure'].map(option => (
                    <button
                      key={option}
                      onClick={() => updateField('motivationStyle', option)}
                      className={`p-4 rounded-2xl backdrop-blur-xl border transition-all capitalize ${
                        formData.motivationStyle === option
                          ? 'bg-white/15 border-[#00F5FF] shadow-[0_0_20px_rgba(0,245,255,0.3)]'
                          : 'bg-white/5 border-white/10 hover:bg-white/10'
                      }`}
                    >
                      {option}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block mb-3">Focus Type</label>
                <div className="grid grid-cols-2 gap-3">
                  {['deep_work', 'short_bursts', 'mixed', 'unpredictable'].map(option => (
                    <button
                      key={option}
                      onClick={() => updateField('focusType', option)}
                      className={`p-4 rounded-2xl backdrop-blur-xl border transition-all ${
                        formData.focusType === option
                          ? 'bg-white/15 border-[#00F5FF] shadow-[0_0_20px_rgba(0,245,255,0.3)]'
                          : 'bg-white/5 border-white/10 hover:bg-white/10'
                      }`}
                    >
                      {option.replace('_', ' ')}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block mb-3">Main Procrastination Triggers</label>
                <div className="grid grid-cols-2 gap-3">
                  {['social_media', 'netflix', 'gaming', 'youtube', 'overthinking', 'perfectionism'].map(option => (
                    <button
                      key={option}
                      onClick={() => toggleArrayItem('procrastinationTriggers', option)}
                      className={`p-3 rounded-2xl backdrop-blur-xl border transition-all text-sm ${
                        formData.procrastinationTriggers.includes(option)
                          ? 'bg-white/15 border-[#FF2E9A] shadow-[0_0_20px_rgba(255,46,154,0.2)]'
                          : 'bg-white/5 border-white/10 hover:bg-white/10'
                      }`}
                    >
                      {option.replace('_', ' ')}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        );

      case 1:
        return (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="space-y-6"
          >
            <div className="text-center space-y-3">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-br from-[#FF2E9A] to-[#9D4EDD] mb-4">
                <Target className="w-8 h-8 text-white" />
              </div>
              <h2 className="text-2xl">Goals Mapping</h2>
              <p className="text-white/60">What are you building towards?</p>
            </div>

            <div className="space-y-6">
              <div>
                <label className="block mb-3">Career Goals</label>
                <div className="grid grid-cols-2 gap-3">
                  {['software_engineer', 'product_manager', 'data_scientist', 'designer', 'entrepreneur', 'researcher'].map(option => (
                    <button
                      key={option}
                      onClick={() => toggleArrayItem('careerGoals', option)}
                      className={`p-3 rounded-2xl backdrop-blur-xl border transition-all text-sm ${
                        formData.careerGoals.includes(option)
                          ? 'bg-white/15 border-[#FF2E9A] shadow-[0_0_20px_rgba(255,46,154,0.2)]'
                          : 'bg-white/5 border-white/10 hover:bg-white/10'
                      }`}
                    >
                      {option.replace('_', ' ')}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block mb-3">Exam Goals</label>
                <div className="grid grid-cols-3 gap-3">
                  {['JEE', 'NEET', 'GATE', 'CAT', 'UPSC', 'None'].map(option => (
                    <button
                      key={option}
                      onClick={() => toggleArrayItem('examGoals', option)}
                      className={`p-3 rounded-2xl backdrop-blur-xl border transition-all text-sm ${
                        formData.examGoals.includes(option)
                          ? 'bg-white/15 border-[#00F5FF] shadow-[0_0_20px_rgba(0,245,255,0.2)]'
                          : 'bg-white/5 border-white/10 hover:bg-white/10'
                      }`}
                    >
                      {option}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block mb-3">Coding Goals</label>
                <div className="grid grid-cols-2 gap-3">
                  {['competitive_programming', 'web_development', 'mobile_dev', 'ml_ai', 'open_source', 'interview_prep'].map(option => (
                    <button
                      key={option}
                      onClick={() => toggleArrayItem('codingGoals', option)}
                      className={`p-3 rounded-2xl backdrop-blur-xl border transition-all text-sm ${
                        formData.codingGoals.includes(option)
                          ? 'bg-white/15 border-[#06FFA5] shadow-[0_0_20px_rgba(6,255,165,0.2)]'
                          : 'bg-white/5 border-white/10 hover:bg-white/10'
                      }`}
                    >
                      {option.replace('_', ' ')}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block mb-3">Long-term Ambition (one line)</label>
                <input
                  type="text"
                  value={formData.longTermAmbition}
                  onChange={(e) => updateField('longTermAmbition', e.target.value)}
                  placeholder="e.g., Build a billion-dollar startup"
                  className="w-full p-4 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-xl focus:border-[#00F5FF] focus:outline-none transition-all"
                />
              </div>
            </div>
          </motion.div>
        );

      case 2:
        return (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="space-y-6"
          >
            <div className="text-center space-y-3">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-br from-[#06FFA5] to-[#00F5FF] mb-4">
                <Clock className="w-8 h-8 text-white" />
              </div>
              <h2 className="text-2xl">Life Operating Data</h2>
              <p className="text-white/60">How does your day flow?</p>
            </div>

            <div className="space-y-6">
              <div>
                <label className="block mb-3">Study/Work Hours Per Day</label>
                <input
                  type="range"
                  min="0"
                  max="16"
                  value={formData.studyHours}
                  onChange={(e) => updateField('studyHours', parseInt(e.target.value))}
                  className="w-full h-2 rounded-full appearance-none cursor-pointer"
                  style={{
                    background: `linear-gradient(to right, #06FFA5 ${(formData.studyHours / 16) * 100}%, rgba(255,255,255,0.1) ${(formData.studyHours / 16) * 100}%)`
                  }}
                />
                <div className="text-center mt-2 text-[#06FFA5] text-xl">{formData.studyHours} hours</div>
              </div>

              <div>
                <label className="block mb-3">Sleep Pattern</label>
                <div className="grid grid-cols-2 gap-3">
                  {['early_bird', 'night_owl', 'irregular', 'sleep_deprived'].map(option => (
                    <button
                      key={option}
                      onClick={() => updateField('sleepPattern', option)}
                      className={`p-4 rounded-2xl backdrop-blur-xl border transition-all ${
                        formData.sleepPattern === option
                          ? 'bg-white/15 border-[#06FFA5] shadow-[0_0_20px_rgba(6,255,165,0.3)]'
                          : 'bg-white/5 border-white/10 hover:bg-white/10'
                      }`}
                    >
                      {option.replace('_', ' ')}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block mb-3">Biggest Distractions</label>
                <div className="grid grid-cols-2 gap-3">
                  {['phone', 'friends', 'family', 'internet', 'noise', 'tiredness'].map(option => (
                    <button
                      key={option}
                      onClick={() => toggleArrayItem('distractions', option)}
                      className={`p-3 rounded-2xl backdrop-blur-xl border transition-all text-sm capitalize ${
                        formData.distractions.includes(option)
                          ? 'bg-white/15 border-[#FF2E9A] shadow-[0_0_20px_rgba(255,46,154,0.2)]'
                          : 'bg-white/5 border-white/10 hover:bg-white/10'
                      }`}
                    >
                      {option}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block mb-3">Energy Rhythm</label>
                <div className="grid grid-cols-2 gap-3">
                  {['morning_peak', 'afternoon_peak', 'evening_peak', 'always_low'].map(option => (
                    <button
                      key={option}
                      onClick={() => updateField('energyRhythm', option)}
                      className={`p-4 rounded-2xl backdrop-blur-xl border transition-all ${
                        formData.energyRhythm === option
                          ? 'bg-white/15 border-[#FFD60A] shadow-[0_0_20px_rgba(255,214,10,0.3)]'
                          : 'bg-white/5 border-white/10 hover:bg-white/10'
                      }`}
                    >
                      {option.replace('_', ' ')}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        );

      case 3:
        return (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="space-y-6"
          >
            <div className="text-center space-y-3">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-br from-[#9D4EDD] to-[#FF2E9A] mb-4">
                <Zap className="w-8 h-8 text-white" />
              </div>
              <h2 className="text-2xl">Friction Audit</h2>
              <p className="text-white/60">What holds you back?</p>
            </div>

            <div className="space-y-6">
              <div>
                <label className="block mb-3">Inconsistency Level (1-10)</label>
                <input
                  type="range"
                  min="1"
                  max="10"
                  value={formData.inconsistencyLevel}
                  onChange={(e) => updateField('inconsistencyLevel', parseInt(e.target.value))}
                  className="w-full h-2 rounded-full appearance-none cursor-pointer"
                  style={{
                    background: `linear-gradient(to right, #FF2E9A ${formData.inconsistencyLevel * 10}%, rgba(255,255,255,0.1) ${formData.inconsistencyLevel * 10}%)`
                  }}
                />
                <div className="text-center mt-2 text-[#FF2E9A] text-xl">{formData.inconsistencyLevel}</div>
              </div>

              <div>
                <label className="block mb-3">Main Focus Issues</label>
                <div className="grid grid-cols-2 gap-3">
                  {['cant_start', 'cant_finish', 'context_switching', 'burnout', 'no_clarity', 'overwhelm'].map(option => (
                    <button
                      key={option}
                      onClick={() => toggleArrayItem('focusIssues', option)}
                      className={`p-3 rounded-2xl backdrop-blur-xl border transition-all text-sm ${
                        formData.focusIssues.includes(option)
                          ? 'bg-white/15 border-[#9D4EDD] shadow-[0_0_20px_rgba(157,78,221,0.2)]'
                          : 'bg-white/5 border-white/10 hover:bg-white/10'
                      }`}
                    >
                      {option.replace('_', ' ')}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block mb-3">Fake Progress Patterns</label>
                <div className="grid grid-cols-2 gap-3">
                  {['tutorial_hell', 'endless_planning', 'too_many_courses', 'surface_learning', 'comparison_trap', 'tool_hopping'].map(option => (
                    <button
                      key={option}
                      onClick={() => toggleArrayItem('fakeProgressPatterns', option)}
                      className={`p-3 rounded-2xl backdrop-blur-xl border transition-all text-sm ${
                        formData.fakeProgressPatterns.includes(option)
                          ? 'bg-white/15 border-[#FFD60A] shadow-[0_0_20px_rgba(255,214,10,0.2)]'
                          : 'bg-white/5 border-white/10 hover:bg-white/10'
                      }`}
                    >
                      {option.replace('_', ' ')}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        );

      case 4:
        const archetype = getArchetype();
        return (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="space-y-8 text-center"
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
              className="inline-flex items-center justify-center w-32 h-32 rounded-full mx-auto"
              style={{
                background: `linear-gradient(135deg, ${archetype.color}, ${archetype.color}80)`,
                boxShadow: `0 0 60px ${archetype.color}60`
              }}
            >
              <Sparkles className="w-16 h-16 text-white" />
            </motion.div>

            <div className="space-y-3">
              <h2 className="text-3xl">Your Growth Archetype</h2>
              <div
                className="text-5xl inline-block bg-gradient-to-r bg-clip-text text-transparent"
                style={{
                  backgroundImage: `linear-gradient(135deg, ${archetype.color}, ${archetype.color}cc)`
                }}
              >
                {archetype.name}
              </div>
              <p className="text-xl text-white/70 max-w-md mx-auto">{archetype.desc}</p>
            </div>

            <div className="p-6 rounded-3xl bg-white/5 backdrop-blur-xl border border-white/10 max-w-md mx-auto">
              <p className="text-white/80">
                We've created a personalized roadmap based on your profile.
                Ready to make discipline addictive?
              </p>
            </div>

            <button
              onClick={handleComplete}
              className="px-8 py-4 rounded-full bg-gradient-to-r from-[#00F5FF] to-[#FF2E9A] text-white text-lg hover:scale-105 transition-transform shadow-[0_0_30px_rgba(0,245,255,0.4)]"
            >
              Enter LEVEL UP
            </button>
          </motion.div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-[#0F0F12] text-white p-6 flex flex-col">
      <div className="max-w-2xl mx-auto w-full flex-1 flex flex-col">
        <div className="mb-8">
          <div className="flex justify-between items-center mb-4">
            <h1 className="text-xl">LEVEL UP</h1>
            <span className="text-sm text-white/50">Step {step + 1} of 5</span>
          </div>
          <div className="h-1 bg-white/10 rounded-full overflow-hidden">
            <motion.div
              className="h-full bg-gradient-to-r from-[#00F5FF] to-[#FF2E9A]"
              initial={{ width: 0 }}
              animate={{ width: `${((step + 1) / 5) * 100}%` }}
              transition={{ duration: 0.3 }}
            />
          </div>
        </div>

        <div className="flex-1 overflow-y-auto pb-24">
          <AnimatePresence mode="wait">
            {renderStep()}
          </AnimatePresence>
        </div>

        {step < 4 && (
          <div className="fixed bottom-6 left-6 right-6 max-w-2xl mx-auto flex gap-3">
            {step > 0 && (
              <button
                onClick={() => setStep(step - 1)}
                className="px-6 py-4 rounded-full bg-white/10 backdrop-blur-xl border border-white/20 hover:bg-white/15 transition-all flex items-center gap-2"
              >
                <ChevronLeft className="w-5 h-5" />
                Back
              </button>
            )}
            <button
              onClick={() => setStep(step + 1)}
              disabled={step === 0 && !formData.motivationStyle}
              className="flex-1 px-6 py-4 rounded-full bg-gradient-to-r from-[#00F5FF] to-[#FF2E9A] text-white hover:scale-[1.02] transition-transform disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 shadow-[0_0_30px_rgba(0,245,255,0.3)]"
            >
              {step === 3 ? 'Reveal Archetype' : 'Continue'}
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default OnboardingFlow;
