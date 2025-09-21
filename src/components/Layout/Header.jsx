import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Shield, Globe, Settings, User, Menu, X, Trophy, Zap, Bell, FileText, LogOut 
} from 'lucide-react';
import { useApp } from '../../contexts/AppContext';

export default function Header() {
  const { state, dispatch } = useApp();
  const { user, userProgress, language, currentView } = state;
  const [showMobileMenu, setShowMobileMenu] = useState(false);

  const toggleLanguage = () => {
    dispatch({ type: 'SET_LANGUAGE', payload: language === 'en' ? 'hi' : 'en' });
  };

  const toggleMobileMenu = () => {
    setShowMobileMenu(!showMobileMenu);
  };

  const navigateToView = (view) => {
    dispatch({ type: 'SET_VIEW', payload: view });
    setShowMobileMenu(false);
  };

  const logout = () => {
    dispatch({ type: 'LOGOUT' });
  };

  const text = {
    en: {
      title: 'Aapada Mitra',
      subtitle: 'Disaster Preparedness Education',
      points: 'Points',
      streak: 'Day Streak',
      level: 'Level',
      dashboard: 'Dashboard',
      modules: 'Modules',
      leaderboard: 'Leaderboard',
      profile: 'Profile',
      alerts: 'Alerts',
      guidelines: 'Guidelines',
      logout: 'Logout'
    },
    hi: {
      title: 'आपदा मित्र',
      subtitle: 'आपदा तैयारी शिक्षा',
      points: 'अंक',
      streak: 'दिन की लकीर',
      level: 'स्तर',
      dashboard: 'डैशबोर्ड',
      modules: 'मॉड्यूल',
      leaderboard: 'लीडरबोर्ड',
      profile: 'प्रोफ़ाइल',
      alerts: 'अलर्ट',
      guidelines: 'निर्देश',
      logout: 'लॉगआउट'
    }
  };

  return (
    <motion.header 
      className="bg-white shadow-sm border-b border-gray-200 sticky top-0 z-50"
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ type: "spring", stiffness: 300, damping: 30 }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo and Title */}
          <motion.div 
            className="flex items-center space-x-3 cursor-pointer"
            onClick={() => navigateToView('dashboard')}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <div className="bg-gradient-to-br from-emerald-500 to-blue-600 p-2 rounded-lg">
              <Shield className="h-6 w-6 text-white" />
            </div>
            <div className="hidden sm:block">
              <h1 className="text-lg font-bold text-gray-900">{text[language].title}</h1>
              <p className="text-xs text-gray-600">{text[language].subtitle}</p>
            </div>
          </motion.div>

          {/* Navigation - Desktop */}
          {user && (
            <div className="hidden md:flex items-center space-x-6">
              <motion.button
                onClick={() => navigateToView('dashboard')}
                className={`px-3 py-2 rounded-lg font-medium transition-colors ${
                  currentView === 'modules' 
                    ? 'bg-emerald-100 text-emerald-700' 
                    : 'text-gray-600 hover:text-emerald-600'
                }`}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                {text[language].modules}
              </motion.button>

              <motion.button
                onClick={() => navigateToView('alerts')}
                className={`px-3 py-2 rounded-lg font-medium transition-colors flex items-center space-x-1 ${
                  currentView === 'alerts' 
                    ? 'bg-red-100 text-red-700' 
                    : 'text-gray-600 hover:text-red-600'
                }`}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Bell className="h-4 w-4" />
                <span>{text[language].alerts}</span>
              </motion.button>

              <motion.button
                onClick={() => navigateToView('guidelines')}
                className={`px-3 py-2 rounded-lg font-medium transition-colors flex items-center space-x-1 ${
                  currentView === 'guidelines' 
                    ? 'bg-purple-100 text-purple-700' 
                    : 'text-gray-600 hover:text-purple-600'
                }`}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <FileText className="h-4 w-4" />
                <span>{text[language].guidelines}</span>
              </motion.button>

              <motion.button
                onClick={() => navigateToView('leaderboard')}
                className={`px-3 py-2 rounded-lg font-medium transition-colors flex items-center space-x-1 ${
                  currentView === 'leaderboard' 
                    ? 'bg-blue-100 text-blue-700' 
                    : 'text-gray-600 hover:text-blue-600'
                }`}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Trophy className="h-4 w-4" />
                <span>{text[language].leaderboard}</span>
              </motion.button>

              {user.role === 'teacher' && (
                <motion.button
                  onClick={() => navigateToView('teacher-dashboard')}
                  className={`px-3 py-2 rounded-lg font-medium transition-colors ${
                    currentView === 'teacher-dashboard' 
                      ? 'bg-orange-100 text-orange-700' 
                      : 'text-gray-600 hover:text-orange-600'
                  }`}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  {text[language].dashboard}
                </motion.button>
              )}
            </div>
          )}

          {/* User Stats and Controls */}
          <div className="flex items-center space-x-3">
            {userProgress && (
              <div className="hidden sm:flex items-center space-x-4">
                <motion.div 
                  className="flex items-center space-x-1 bg-yellow-100 px-3 py-1 rounded-full"
                  whileHover={{ scale: 1.05 }}
                >
                  <Trophy className="h-4 w-4 text-yellow-600" />
                  <span className="text-sm font-medium text-yellow-700">
                    {userProgress.totalPoints}
                  </span>
                </motion.div>
                
                <motion.div 
                  className="flex items-center space-x-1 bg-orange-100 px-3 py-1 rounded-full"
                  whileHover={{ scale: 1.05 }}
                >
                  <Zap className="h-4 w-4 text-orange-600" />
                  <span className="text-sm font-medium text-orange-700">
                    {userProgress.streak}
                  </span>
                </motion.div>
              </div>
            )}

            {/* Language Toggle */}
            <motion.button
              onClick={toggleLanguage}
              className="p-2 rounded-lg bg-gray-100 text-gray-600 hover:bg-gray-200 transition-colors"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Globe className="h-5 w-5" />
            </motion.button>

            {/* Logout */}
            {user && (
              <motion.button
                onClick={logout}
                className="p-2 rounded-lg bg-red-100 text-red-600 hover:bg-red-200 transition-colors"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <LogOut className="h-5 w-5" />
              </motion.button>
            )}

            {/* Mobile Menu Button */}
            <motion.button
              onClick={toggleMobileMenu}
              className="md:hidden p-2 rounded-lg bg-gray-100 text-gray-600 hover:bg-gray-200 transition-colors"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {showMobileMenu ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </motion.button>
          </div>
        </div>

        {/* Mobile Menu */}
        {showMobileMenu && (
          <motion.div
            className="md:hidden py-4 border-t border-gray-200"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
          >
            <div className="flex flex-col space-y-3">
              {user && (
                <>
                  <button
                    onClick={() => navigateToView('modules')}
                    className={`text-left px-3 py-2 rounded-lg font-medium transition-colors ${
                      currentView === 'modules' 
                        ? 'bg-emerald-100 text-emerald-700' 
                        : 'text-gray-600 hover:text-emerald-600'
                    }`}
                  >
                    {text[language].modules}
                  </button>

                  <button
                    onClick={() => navigateToView('alerts')}
                    className={`text-left px-3 py-2 rounded-lg font-medium transition-colors flex items-center space-x-1 ${
                      currentView === 'alerts' 
                        ? 'bg-red-100 text-red-700' 
                        : 'text-gray-600 hover:text-red-600'
                    }`}
                  >
                    <Bell className="h-4 w-4" />
                    <span>{text[language].alerts}</span>
                  </button>

                  <button
                    onClick={() => navigateToView('guidelines')}
                    className={`text-left px-3 py-2 rounded-lg font-medium transition-colors flex items-center space-x-1 ${
                      currentView === 'guidelines' 
                        ? 'bg-purple-100 text-purple-700' 
                        : 'text-gray-600 hover:text-purple-600'
                    }`}
                  >
                    <FileText className="h-4 w-4" />
                    <span>{text[language].guidelines}</span>
                  </button>

                  <button
                    onClick={() => navigateToView('leaderboard')}
                    className={`text-left px-3 py-2 rounded-lg font-medium transition-colors flex items-center space-x-1 ${
                      currentView === 'leaderboard' 
                        ? 'bg-blue-100 text-blue-700' 
                        : 'text-gray-600 hover:text-blue-600'
                    }`}
                  >
                    <Trophy className="h-4 w-4" />
                    <span>{text[language].leaderboard}</span>
                  </button>

                  {user.role === 'teacher' && (
                    <button
                      onClick={() => navigateToView('teacher-dashboard')}
                      className={`text-left px-3 py-2 rounded-lg font-medium transition-colors ${
                        currentView === 'teacher-dashboard' 
                          ? 'bg-orange-100 text-orange-700' 
                          : 'text-gray-600 hover:text-orange-600'
                      }`}
                    >
                      {text[language].dashboard}
                    </button>
                  )}

                  {/* Logout in Mobile */}
                  <button
                    onClick={logout}
                    className="flex items-center space-x-1 text-left px-3 py-2 rounded-lg font-medium transition-colors text-red-600 hover:bg-red-100"
                  >
                    <LogOut className="h-4 w-4" />
                    <span>{text[language].logout}</span>
                  </button>
                </>
              )}
            </div>
          </motion.div>
        )}
      </div>
    </motion.header>
  );
}
