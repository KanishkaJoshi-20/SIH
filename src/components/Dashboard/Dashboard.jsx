import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Trophy, Zap, Star, Play, Lock, MessageCircle } from 'lucide-react';
import { useApp } from '../../contexts/AppContext';
import confetti from 'canvas-confetti';

// --- RakshakChatbot Component ---
function RakshakChatbot() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([
    { from: 'bot', text: 'Hi! I am Rakshak 🤖. How can I help you today?' }
  ]);
  const [input, setInput] = useState('');

  const handleSend = (e) => {
    e.preventDefault();
    if (!input.trim()) return;
    setMessages((msgs) => [...msgs, { from: 'user', text: input }]);
    setTimeout(() => {
      setMessages((msgs) => [
        ...msgs,
        { from: 'bot', text: "I'm here to assist you with disaster preparedness. 🚨" }
      ]);
    }, 700);
    setInput('');
  };

  return (
    <>
      <button
        className="fixed bottom-6 right-6 z-50 bg-emerald-600 hover:bg-emerald-700 text-white rounded-full shadow-lg p-4 flex items-center justify-center transition-all"
        onClick={() => setOpen((o) => !o)}
        aria-label="Open Rakshak Chatbot"
      >
        <MessageCircle className="h-7 w-7" />
        <span className="ml-2 font-semibold hidden sm:inline">Rakshak</span>
      </button>
      {open && (
        <div className="fixed bottom-24 right-6 z-50 w-80 max-w-xs bg-white rounded-2xl shadow-2xl flex flex-col overflow-hidden border border-emerald-200">
          <div className="bg-emerald-600 text-white px-4 py-3 flex items-center justify-between">
            <span className="font-bold">Rakshak</span>
            <button
              className="text-white hover:text-emerald-200"
              onClick={() => setOpen(false)}
              aria-label="Close chatbot"
            >
              ×
            </button>
          </div>
          <div className="flex-1 p-3 space-y-2 overflow-y-auto max-h-72 bg-emerald-50">
            {messages.map((msg, idx) => (
              <div
                key={idx}
                className={`flex ${msg.from === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`px-3 py-2 rounded-lg text-sm max-w-[80%] ${
                    msg.from === 'user'
                      ? 'bg-emerald-600 text-white'
                      : 'bg-white border border-emerald-200 text-gray-800'
                  }`}
                >
                  {msg.text}
                </div>
              </div>
            ))}
          </div>
          <form onSubmit={handleSend} className="flex border-t border-emerald-100 bg-white">
            <input
              className="flex-1 px-3 py-2 outline-none text-sm"
              placeholder="Type your message..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              autoFocus
            />
            <button
              type="submit"
              className="px-4 text-emerald-600 font-bold hover:text-emerald-800 transition"
              disabled={!input.trim()}
            >
              Send
            </button>
          </form>
        </div>
      )}
    </>
  );
}

// --- Dashboard Component ---
export default function Dashboard() {
  const { state, dispatch, refreshDashboard } = useApp();
  const { user, modules, language } = state;

  useEffect(() => {
    refreshDashboard();
  }, [refreshDashboard]);

  const text = {
    en: {
      welcome: 'Welcome back',
      yourProgress: 'Your Progress',
      points: 'Points',
      streak: 'Day Streak',
      level: 'Level',
      badges: 'Badges',
      availableModules: 'Available Modules',
      continue: 'Continue',
      start: 'Start',
      locked: 'Locked',
      completed: 'Completed',
      minutes: 'minutes',
      lessons: 'lessons'
    },
    hi: {
      welcome: 'वापसी पर स्वागत',
      yourProgress: 'आपकी प्रगति',
      points: 'अंक',
      streak: 'दिन की लकीर',
      level: 'स्तर',
      badges: 'बैज',
      availableModules: 'उपलब्ध मॉड्यूल',
      continue: 'जारी रखें',
      start: 'शुरू करें',
      locked: 'बंद',
      completed: 'पूर्ण',
      minutes: 'मिनट',
      lessons: 'पाठ'
    }
  };

  const handleModuleClick = (module) => {
    if (module.isLocked) return;
    dispatch({ type: 'SET_SELECTED_MODULE', payload: module });
    dispatch({ type: 'SET_VIEW', payload: 'module-content' });
  };

  const handleBadgeClick = () => {
    confetti({
      particleCount: 120,
      spread: 80,
      origin: { y: 0.6 }
    });
  };

  const difficultyColors = {
    beginner: 'from-green-400 to-green-600',
    intermediate: 'from-yellow-400 to-yellow-600',
    advanced: 'from-red-400 to-red-600'
  };

  const getModuleStatus = (module) => {
    if (module.isLocked) return 'locked';
    if (module.progressPercentage === 100) return 'completed';
    if (module.completedLessonsCount > 0 && module.completedLessonsCount === module.lessons.length) return 'completed';
    return 'available';
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-gray-100 py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <motion.div
          className="mb-10 bg-gradient-to-r from-emerald-400 to-blue-500 text-white p-8 rounded-2xl shadow-xl"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="text-4xl font-bold mb-2">
            {text[language].welcome}, {user?.fullName || user?.name}! 👋
          </h1>
          <p className="text-white/90 text-lg">
            Level up your disaster preparedness journey 🚀
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8">
          
          {/* Progress + Badges */}
          <motion.div
            className="lg:col-span-1"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
          >
            <div className="bg-white rounded-2xl shadow-lg p-6 mb-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-6">
                {text[language].yourProgress}
              </h2>

              {/* Points */}
              <motion.div
                className="flex items-center justify-between p-4 bg-yellow-50 rounded-xl shadow-sm"
                whileHover={{ scale: 1.03 }}
              >
                <div className="flex items-center space-x-3">
                  <Trophy className="h-8 w-8 text-yellow-600" />
                  <div>
                    <p className="font-bold text-yellow-900 text-lg">
                      {user?.points ?? 0}
                    </p>
                    <p className="text-sm text-yellow-700">{text[language].points}</p>
                  </div>
                </div>
              </motion.div>

              {/* Streak */}
              <motion.div
                className="flex items-center justify-between p-4 bg-orange-50 rounded-xl shadow-sm mt-4"
                whileHover={{ scale: 1.03 }}
              >
                <div className="flex items-center space-x-3">
                  <Zap className="h-8 w-8 text-orange-600" />
                  <div>
                    <p className="font-bold text-orange-900 text-lg">
                      {user?.streak ?? 0}
                    </p>
                    <p className="text-sm text-orange-700">{text[language].streak}</p>
                  </div>
                </div>
              </motion.div>

              {/* Level */}
              <motion.div
                className="flex items-center justify-between p-4 bg-blue-50 rounded-xl shadow-sm mt-4"
                whileHover={{ scale: 1.03 }}
              >
                <div className="flex items-center space-x-3">
                  <Star className="h-8 w-8 text-blue-600" />
                  <div>
                    <p className="font-bold text-blue-900 text-lg">
                      {user?.level ?? 1}
                    </p>
                    <p className="text-sm text-blue-700">{text[language].level}</p>
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Badges */}
            {user?.badges?.length > 0 && (
              <motion.div
                className="bg-white rounded-2xl shadow-lg p-6"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.4 }}
              >
                <h3 className="text-lg font-semibold text-gray-900 mb-4">
                  {text[language].badges}
                </h3>
                <div className="grid grid-cols-2 gap-4">
                  {user.badges.map((badge, index) => (
                    <motion.div
                      key={badge.id}
                      className="text-center p-4 rounded-xl bg-white/70 backdrop-blur shadow-md cursor-pointer border hover:border-emerald-400"
                      onClick={handleBadgeClick}
                      whileHover={{ scale: 1.08 }}
                      whileTap={{ scale: 0.95 }}
                      transition={{ delay: 0.5 + index * 0.1 }}
                    >
                      <div className="text-2xl mb-1">{badge.icon}</div>
                      <p className="text-xs font-medium text-gray-700">
                        {badge.title[language]}
                      </p>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            )}
          </motion.div>

          {/* Modules */}
          <motion.div
            className="lg:col-span-2"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
          >
            <h2 className="text-2xl font-bold text-gray-900 mb-6">
              {text[language].availableModules}
            </h2>

            <div className="grid sm:grid-cols-2 gap-6">
              {modules.map((module, index) => {
                const status = getModuleStatus(module);
                return (
                  <motion.div
                    key={module.id}
                    className={`relative rounded-2xl p-6 border transition-all duration-300 
                      ${status === 'locked'
                        ? 'bg-gray-100 border-gray-200 opacity-60 cursor-not-allowed'
                        : 'bg-white border-gray-100 hover:shadow-2xl cursor-pointer'
                      }`}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: status === 'locked' ? 0.7 : 1, y: 0 }}
                    transition={{ delay: 0.4 + index * 0.1 }}
                    onClick={() => handleModuleClick(module)}
                    whileHover={status !== 'locked' ? { scale: 1.03, y: -5 } : {}}
                    whileTap={status !== 'locked' ? { scale: 0.97 } : {}}
                  >
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-center space-x-4">
                        <div className="text-4xl">{module.icon}</div>
                        <div>
                          <h3 className="text-lg font-semibold text-gray-900">
                            {module.title[language]}
                          </h3>
                          <p className="text-sm text-gray-600 mt-1">
                            {module.estimatedTime} {text[language].minutes} • {module.lessons.length} {text[language].lessons}
                          </p>
                        </div>
                      </div>

                      {/* Status */}
                      <div>
                        {status === 'completed' && (
                          <div className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm font-medium">
                            {text[language].completed}
                          </div>
                        )}
                        {status === 'locked' && (
                          <div className="bg-gray-100 text-gray-500 px-3 py-1 rounded-full text-sm font-medium flex items-center space-x-1">
                            <Lock className="h-3 w-3" />
                            <span>{text[language].locked}</span>
                          </div>
                        )}
                        {status === 'available' && (
                          <motion.div
                            className="bg-emerald-100 text-emerald-700 px-4 py-2 rounded-full font-medium flex items-center space-x-1"
                            whileHover={{ scale: 1.05 }}
                          >
                            <Play className="h-4 w-4" />
                            <span>{text[language].start}</span>
                          </motion.div>
                        )}
                      </div>
                    </div>

                    <p className="text-gray-600 mb-4">{module.description[language]}</p>

                    {/* Progress Bar */}
                    {status !== 'locked' && (
                      <div className="w-full bg-gray-200 rounded-full h-2 overflow-hidden">
                        <motion.div
                          className={`h-2 rounded-full bg-gradient-to-r ${difficultyColors[module.difficulty]}`}
                          initial={{ width: 0 }}
                          animate={{ width: `${module.progressPercentage ?? 0}%` }}
                          transition={{ duration: 1.2 }}
                        />
                      </div>
                    )}
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>
      {/* Rakshak Chatbot Button and Popup (always visible at bottom right) */}
      <RakshakChatbot />
    </div>
  );
}
