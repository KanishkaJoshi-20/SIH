import React from 'react';
import { motion } from 'framer-motion';
import { Trophy, Medal, Award, Zap, Crown } from 'lucide-react';
import { useApp } from '../../contexts/AppContext';
import { mockLeaderboard } from '../../data/mockData';

export default function Leaderboard() {
  const { state } = useApp();
  const { user, language } = state;

  const text = {
    en: {
      title: 'Leaderboard',
      subtitle: 'Top performers from your institution',
      rank: 'Rank',
      name: 'Name',
      points: 'Points',
      streak: 'Streak',
      you: 'You',
      days: 'days',
      institution: 'Institution'
    },
    hi: {
      title: 'लीडरबोर्ड',
      subtitle: 'आपकी संस्था के शीर्ष प्रदर्शनकर्ता',
      rank: 'रैंक',
      name: 'नाम',
      points: 'अंक',
      streak: 'लकीर',
      you: 'आप',
      days: 'दिन',
      institution: 'संस्थान'
    }
  };

  const getRankIcon = (rank) => {
    switch (rank) {
      case 1:
        return <Crown className="h-6 w-6 text-yellow-500" />;
      case 2:
        return <Medal className="h-6 w-6 text-gray-400" />;
      case 3:
        return <Award className="h-6 w-6 text-amber-600" />;
      default:
        return <div className="w-6 h-6 flex items-center justify-center text-gray-500 font-bold">#{rank}</div>;
    }
  };

  const getRankBg = (rank) => {
    switch (rank) {
      case 1:
        return 'bg-gradient-to-r from-yellow-50 to-amber-50 border-yellow-200';
      case 2:
        return 'bg-gradient-to-r from-gray-50 to-slate-50 border-gray-200';
      case 3:
        return 'bg-gradient-to-r from-amber-50 to-orange-50 border-amber-200';
      default:
        return 'bg-white border-gray-200';
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          className="text-center mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="w-16 h-16 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full flex items-center justify-center mx-auto mb-4">
            <Trophy className="h-8 w-8 text-white" />
          </div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">{text[language].title}</h1>
          <p className="text-gray-600">{text[language].subtitle}</p>
          <p className="text-sm text-gray-500 mt-1">
            {text[language].institution}: {user?.institution || 'Delhi Public School'}
          </p>
        </motion.div>

        {/* Top 3 Podium */}
        <motion.div
          className="grid md:grid-cols-3 gap-6 mb-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          {mockLeaderboard.slice(0, 3).map((entry, index) => {
            const podiumOrder = [1, 0, 2]; // Second, First, Third
            const actualIndex = podiumOrder[index];
            const actualEntry = mockLeaderboard[actualIndex];
            
            return (
              <motion.div
                key={actualEntry.userId}
                className={`text-center p-6 rounded-xl shadow-lg border-2 ${getRankBg(actualEntry.rank)} ${
                  actualEntry.rank === 1 ? 'md:order-2 transform md:scale-105' : 
                  actualEntry.rank === 2 ? 'md:order-1' : 'md:order-3'
                }`}
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 + actualIndex * 0.1 }}
                whileHover={{ scale: 1.02 }}
              >
                <div className="mb-4">
                  {getRankIcon(actualEntry.rank)}
                </div>
                
                <div className="w-20 h-20 bg-gradient-to-br from-emerald-400 to-blue-500 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-white font-bold text-xl">
                    {actualEntry.name.split(' ').map(n => n[0]).join('')}
                  </span>
                </div>
                
                <h3 className="font-bold text-gray-900 mb-1">
                  {actualEntry.name}
                  {actualEntry.userId === user?.id && (
                    <span className="ml-2 text-emerald-600 text-sm">({text[language].you})</span>
                  )}
                </h3>
                
                <div className="space-y-2">
                  <div className="flex items-center justify-center space-x-1">
                    <Trophy className="h-4 w-4 text-yellow-600" />
                    <span className="font-semibold text-gray-700">{actualEntry.points}</span>
                  </div>
                  
                  <div className="flex items-center justify-center space-x-1">
                    <Zap className="h-4 w-4 text-orange-600" />
                    <span className="text-gray-600 text-sm">
                      {actualEntry.streak} {text[language].days}
                    </span>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Full Leaderboard */}
        <motion.div
          className="bg-white rounded-xl shadow-lg overflow-hidden"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
        >
          <div className="px-6 py-4 bg-gray-50 border-b border-gray-200">
            <h3 className="text-lg font-semibold text-gray-900">
              Complete Rankings
            </h3>
          </div>

          <div className="divide-y divide-gray-200">
            {mockLeaderboard.map((entry, index) => (
              <motion.div
                key={entry.userId}
                className={`px-6 py-4 hover:bg-gray-50 transition-colors ${
                  entry.userId === user?.id ? 'bg-emerald-50 border-l-4 border-emerald-500' : ''
                }`}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.7 + index * 0.05 }}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <div className="flex items-center justify-center w-8 h-8">
                      {entry.rank <= 3 ? (
                        getRankIcon(entry.rank)
                      ) : (
                        <span className="text-gray-500 font-semibold">#{entry.rank}</span>
                      )}
                    </div>
                    
                    <div className="w-12 h-12 bg-gradient-to-br from-emerald-400 to-blue-500 rounded-full flex items-center justify-center">
                      <span className="text-white font-bold">
                        {entry.name.split(' ').map(n => n[0]).join('')}
                      </span>
                    </div>
                    
                    <div>
                      <div className="font-semibold text-gray-900">
                        {entry.name}
                        {entry.userId === user?.id && (
                          <span className="ml-2 text-emerald-600 text-sm font-normal">
                            ({text[language].you})
                          </span>
                        )}
                      </div>
                      <div className="text-sm text-gray-500">{entry.institution}</div>
                    </div>
                  </div>

                  <div className="flex items-center space-x-6">
                    <div className="text-center">
                      <div className="flex items-center space-x-1">
                        <Trophy className="h-4 w-4 text-yellow-600" />
                        <span className="font-semibold text-gray-900">{entry.points}</span>
                      </div>
                      <div className="text-xs text-gray-500">{text[language].points}</div>
                    </div>
                    
                    <div className="text-center">
                      <div className="flex items-center space-x-1">
                        <Zap className="h-4 w-4 text-orange-600" />
                        <span className="font-semibold text-gray-900">{entry.streak}</span>
                      </div>
                      <div className="text-xs text-gray-500">{text[language].streak}</div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* User's Position */}
        {user && (
          <motion.div
            className="mt-6 text-center text-gray-600"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
          >
            <p>
              You are currently ranked #{mockLeaderboard.find(entry => entry.userId === user.id)?.rank || 'N/A'} 
              {' '}out of {mockLeaderboard.length} students
            </p>
          </motion.div>
        )}
      </div>
    </div>
  );
}