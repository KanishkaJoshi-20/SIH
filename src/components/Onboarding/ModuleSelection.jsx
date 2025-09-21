import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle, Circle, ArrowRight, ArrowLeft, Zap } from 'lucide-react';
import { useApp } from '../../contexts/AppContext';
import { mockModules, mockProgress } from '../../data/mockData';

export default function ModuleSelection() {
  const { state, dispatch } = useApp();
  const { language, user } = state;
  
  const [selectedModules, setSelectedModules] = useState(['flood-basics']);

  const text = {
    en: {
      title: 'Choose Your Learning Path',
      subtitle: 'Select the disaster preparedness modules you want to learn',
      recommended: 'Recommended for beginners',
      beginner: 'Beginner',
      intermediate: 'Intermediate',
      advanced: 'Advanced',
      minutes: 'minutes',
      continue: 'Start Learning',
      back: 'Back',
      selectAll: 'Select All',
      selectNone: 'Clear All'
    },
    hi: {
      title: 'अपना शिक्षण पथ चुनें',
      subtitle: 'उन आपदा तैयारी मॉड्यूल का चयन करें जिन्हें आप सीखना चाहते हैं',
      recommended: 'शुरुआती लोगों के लिए अनुशंसित',
      beginner: 'शुरुआती',
      intermediate: 'मध्यम',
      advanced: 'उन्नत',
      minutes: 'मिनट',
      continue: 'सीखना शुरू करें',
      back: 'वापस',
      selectAll: 'सभी चुनें',
      selectNone: 'सभी हटाएं'
    }
  };

  const difficultyColors = {
    beginner: 'bg-green-100 text-green-700',
    intermediate: 'bg-yellow-100 text-yellow-700',
    advanced: 'bg-red-100 text-red-700'
  };

  const handleModuleToggle = (moduleId) => {
    setSelectedModules(prev => 
      prev.includes(moduleId)
        ? prev.filter(id => id !== moduleId)
        : [...prev, moduleId]
    );
  };

  const handleSelectAll = () => {
    setSelectedModules(mockModules.map(module => module.id));
  };

  const handleClearAll = () => {
    setSelectedModules([]);
  };

  const handleContinue = () => {
    // Initialize user progress
    const initialProgress = {
      userId: user.id,
      totalPoints: 0,
      streak: 0,
      level: 1,
      completedModules: [],
      badges: [],
      lastActive: new Date().toISOString().split('T')[0]
    };

    // Set selected modules and progress
    dispatch({ type: 'SET_MODULES', payload: mockModules });
    dispatch({ type: 'SET_PROGRESS', payload: initialProgress });
    dispatch({ type: 'SET_VIEW', payload: 'dashboard' });
  };

  const handleBack = () => {
    dispatch({ type: 'SET_VIEW', payload: 'user-registration' });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-emerald-50 p-4">
      <div className="max-w-4xl mx-auto">
        <motion.div
          className="text-center mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="w-16 h-16 bg-gradient-to-br from-emerald-500 to-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
            <Zap className="h-8 w-8 text-white" />
          </div>
          <h2 className="text-3xl font-bold text-gray-900 mb-2">{text[language].title}</h2>
          <p className="text-gray-600 text-lg">{text[language].subtitle}</p>
        </motion.div>

        <motion.div
          className="flex justify-center space-x-4 mb-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          <button
            onClick={handleSelectAll}
            className="px-4 py-2 bg-emerald-100 text-emerald-700 rounded-lg hover:bg-emerald-200 transition-colors font-medium"
          >
            {text[language].selectAll}
          </button>
          <button
            onClick={handleClearAll}
            className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors font-medium"
          >
            {text[language].selectNone}
          </button>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6 mb-8">
          {mockModules.map((module, index) => (
            <motion.div
              key={module.id}
              className={`bg-white rounded-xl shadow-lg border-2 transition-all duration-300 cursor-pointer ${
                selectedModules.includes(module.id)
                  ? 'border-emerald-500 ring-2 ring-emerald-200'
                  : 'border-gray-200 hover:border-gray-300'
              }`}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 + index * 0.1 }}
              onClick={() => handleModuleToggle(module.id)}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <div className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center space-x-3">
                    <div className="text-3xl">{module.icon}</div>
                    <div>
                      <h3 className="font-semibold text-gray-900 text-lg">
                        {module.title[language]}
                      </h3>
                      <div className="flex items-center space-x-2 mt-1">
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${difficultyColors[module.difficulty]}`}>
                          {text[language][module.difficulty]}
                        </span>
                        <span className="text-sm text-gray-500">
                          {module.estimatedTime} {text[language].minutes}
                        </span>
                      </div>
                    </div>
                  </div>
                  
                  {selectedModules.includes(module.id) ? (
                    <CheckCircle className="h-6 w-6 text-emerald-500" />
                  ) : (
                    <Circle className="h-6 w-6 text-gray-300" />
                  )}
                </div>

                <p className="text-gray-600 mb-4">
                  {module.description[language]}
                </p>

                {module.id === 'flood-basics' && (
                  <div className="flex items-center text-emerald-600 text-sm font-medium">
                    <Zap className="h-4 w-4 mr-1" />
                    {text[language].recommended}
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          className="flex justify-between items-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
        >
          <motion.button
            onClick={handleBack}
            className="flex items-center space-x-2 px-6 py-3 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <ArrowLeft className="h-4 w-4" />
            <span>{text[language].back}</span>
          </motion.button>

          <motion.button
            onClick={handleContinue}
            disabled={selectedModules.length === 0}
            className={`flex items-center space-x-2 px-8 py-3 rounded-lg font-semibold transition-all duration-300 ${
              selectedModules.length > 0
                ? 'bg-gradient-to-r from-emerald-500 to-blue-600 text-white hover:shadow-lg'
                : 'bg-gray-300 text-gray-500 cursor-not-allowed'
            }`}
            whileHover={selectedModules.length > 0 ? { scale: 1.02 } : {}}
            whileTap={selectedModules.length > 0 ? { scale: 0.98 } : {}}
          >
            <span>{text[language].continue}</span>
            <ArrowRight className="h-4 w-4" />
          </motion.button>
        </motion.div>

        {selectedModules.length > 0 && (
          <motion.div
            className="mt-6 text-center text-gray-600"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
          >
            <p>
              {selectedModules.length} module{selectedModules.length !== 1 ? 's' : ''} selected
            </p>
          </motion.div>
        )}
      </div>
    </div>
  );
}