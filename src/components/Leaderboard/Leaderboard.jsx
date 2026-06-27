import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Trophy, Medal, Award, Zap, Crown } from 'lucide-react';
import { useApp, authHeaders } from '../../contexts/AppContext';

export default function Leaderboard() {
  const { state } = useApp();
  const { user, language } = state;
  
  // Real live database state management
  const [leaderboardData, setLeaderboardData] = useState([]);
  const [loading, setLoading] = useState(true);

 
  
          
  useEffect(() => {
    const fetchLeaderboard = async () => {
      try {
        const response = await fetch('/api/leaderboard', {
          headers: authHeaders(),
        });
        if (response.ok) {
          const rawData = await response.json();

          let arrayData = [];
          if (rawData?.data?.rankedList && Array.isArray(rawData.data.rankedList)) {
            arrayData = rawData.data.rankedList;
          } else if (rawData?.data && Array.isArray(rawData.data)) {
            arrayData = rawData.data;
          } else if (Array.isArray(rawData)) {
            arrayData = rawData;
          }

          const rankedData = arrayData.map((entry, index) => {
            const resolvedName =
              entry.fullName ||
              entry.name ||
              entry.username ||
              entry.user?.fullName ||
              entry.user?.name ||
              'Anonymous User';

            const resolvedPoints =
              entry.points ??
              entry.totalPoints ??
              entry.userProgress?.totalPoints ??
              entry.pointsEarned ??
              entry.score ??
              entry.user?.points ??
              0;

            const resolvedId =
              entry._id ||
              entry.userId ||
              entry.id ||
              entry.user?._id ||
              entry.user?.id ||
              `user-${index}`;

            return {
              ...entry,
              rank: index + 1,
              displayName: resolvedName,
              displayPoints: resolvedPoints,
              userId: String(resolvedId),
            };
          });

          setLeaderboardData(rankedData);
        }
      } catch (error) {
        console.error('Failed to connect to live leaderboard backend:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchLeaderboard();
  }, []);

        
           
    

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
      institution: 'Institution',
      loading: 'Fetching live campus rankings...'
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
      institution: 'संस्थान',
      loading: 'लाइव रैंकिंग लोड हो रही है...'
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

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <p className="text-gray-500 font-medium animate-pulse">{text[language].loading}</p>
      </div>
    );
  }

  if (leaderboardData.length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <p className="text-gray-500">No student progress recorded yet. Take a quiz to claim rank #1!</p>
      </div>
    );
  }

// Unpack user identity identifiers robustly to match Sam
  const loggedInId = user ? String(user._id || user.id || user.uid || '') : '';
  const loggedInEmail = user?.email ? String(user.email).toLowerCase() : '';
  const loggedInName = user?.fullName ? String(user.fullName).toLowerCase() : '';

  // Scan rows using every fallback to clean up N/A
  const userRankObj = leaderboardData.find(entry => {
    const entryId = String(entry.userId || entry._id || '');
    const entryEmail = entry.email ? String(entry.email).toLowerCase() : '';
    const entryName = entry.displayName ? String(entry.displayName).toLowerCase() : '';
    const nestedName = entry.user?.fullName ? String(entry.user.fullName).toLowerCase() : '';
    
    return (loggedInId && entryId === loggedInId) || 
           (loggedInEmail && entryEmail === loggedInEmail) ||
           (loggedInName && (entryName === loggedInName || nestedName === loggedInName));
  });
  // ADD THESE TWO LINES HERE:
  const topThree = leaderboardData.slice(0, 3);
  const podiumOrder = topThree.length === 3 ? [1, 0, 2] : Array.from({ length: topThree.length }, (_, i) => i);

  const isCurrentUser = (entry) => {
    const entryId = String(entry.userId || entry._id || '');
    const entryEmail = entry.email ? String(entry.email).toLowerCase() : '';
    const entryName = entry.displayName ? String(entry.displayName).toLowerCase() : '';
    const nestedName = entry.user?.fullName ? String(entry.user.fullName).toLowerCase() : '';
    
    return (loggedInId && entryId === loggedInId) || 
           (loggedInEmail && entryEmail === loggedInEmail) ||
           (loggedInName && (entryName === loggedInName || nestedName === loggedInName));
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
          <p className="text-sm text-gray-500 mt-1 uppercase tracking-wider font-semibold">
            {text[language].institution}: {user?.institution || 'Campus'}
          </p>
        </motion.div>

        {/* Top 3 Podium Dynamic Layout */}
        {topThree.length > 0 && (
          <motion.div
            className="grid md:grid-cols-3 gap-6 mb-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
          >
            {podiumOrder.map((mappedIndex) => {
              const actualEntry = topThree[mappedIndex];
              if (!actualEntry) return null;
              
              const isMe = isCurrentUser(actualEntry);
              
              return (
                <motion.div
                  key={actualEntry.userId}
                  className={`text-center p-6 rounded-xl shadow-lg border-2 ${getRankBg(actualEntry.rank)} ${
                    actualEntry.rank === 1 ? 'md:order-2 transform md:scale-105 border-yellow-400' : 
                    actualEntry.rank === 2 ? 'md:order-1' : 'md:order-3'
                  }`}
                  initial={{ opacity: 0, y: 50 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 + mappedIndex * 0.1 }}
                  whileHover={{ scale: 1.02 }}
                >
                  <div className="mb-4">
                    {getRankIcon(actualEntry.rank)}
                  </div>
                  
                  <div className="w-20 h-20 bg-gradient-to-br from-emerald-400 to-blue-500 rounded-full flex items-center justify-center mx-auto mb-4 shadow-inner">
                    <span className="text-white font-bold text-xl">
                      {actualEntry.displayName.split(' ').filter(Boolean).map(n => n[0]).join('').toUpperCase().slice(0, 2) || 'U'}
                    </span>
                  </div>
                  
                  <h3 className="font-bold text-gray-900 mb-1 flex items-center justify-center gap-1">
                    {actualEntry.displayName}
                    {isMe && (
                      <span className="ml-1 text-emerald-600 text-xs px-2 py-0.5 bg-emerald-100 rounded-full">
                        {text[language].you}
                      </span>
                    )}
                  </h3>
                  
                  <div className="space-y-2">
                    <div className="flex items-center justify-center space-x-1">
                      <Trophy className="h-4 w-4 text-yellow-600" />
                      <span className="font-bold text-gray-800">{actualEntry.displayPoints}</span>
                    </div>
                    
                    <div className="flex items-center justify-center space-x-1">
                      <Zap className="h-4 w-4 text-orange-600" />
                      <span className="text-gray-600 text-sm">
                        {actualEntry.dayStreak || actualEntry.streak || 0} {text[language].days}
                      </span>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        )}

        {/* Complete Live Rankings */}
        <motion.div
          className="bg-white rounded-xl shadow-lg overflow-hidden border border-gray-100"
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
            {leaderboardData.map((entry, index) => {
              const isMe = isCurrentUser(entry);
              return (
                <motion.div
                  key={entry.userId}
                  className={`px-6 py-4 hover:bg-gray-50 transition-colors ${
                    isMe ? 'bg-emerald-50/70 border-l-4 border-emerald-500' : ''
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
                      
                      <div className="w-12 h-12 bg-gradient-to-br from-emerald-400 to-blue-500 rounded-full flex items-center justify-center shadow-sm">
                        <span className="text-white font-bold">
                          {entry.displayName.split(' ').filter(Boolean).map(n => n[0]).join('').toUpperCase().slice(0, 2) || 'U'}
                        </span>
                      </div>
                      
                      <div>
                        <div className="font-semibold text-gray-900 flex items-center gap-2">
                          {entry.displayName}
                          {isMe && (
                            <span className="text-emerald-600 text-xs px-2 py-0.5 bg-emerald-100 rounded-full font-medium">
                              {text[language].you}
                            </span>
                          )}
                        </div>
                        <div className="text-sm text-gray-500">{entry.institution || 'Institutional Peer'}</div>
                      </div>
                    </div>

                    <div className="flex items-center space-x-6">
                      <div className="text-center w-16">
                        <div className="flex items-center justify-center space-x-1">
                          <Trophy className="h-4 w-4 text-yellow-600" />
                          <span className="font-bold text-gray-900">{entry.displayPoints}</span>
                        </div>
                        <div className="text-xs text-gray-400 uppercase tracking-tight">{text[language].points}</div>
                      </div>
                      
                      <div className="text-center w-16">
                        <div className="flex items-center justify-center space-x-1">
                          <Zap className="h-4 w-4 text-orange-600" />
                          <span className="font-bold text-gray-900">{entry.dayStreak || entry.streak || 0}</span>
                        </div>
                        <div className="text-xs text-gray-400 uppercase tracking-tight">{text[language].streak}</div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>

        {/* Live User's Position Tracker */}
        {user && (
          <motion.div
            className="mt-6 text-center text-gray-700 bg-white shadow-sm border border-gray-100 py-3 px-4 rounded-xl font-medium"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
          >
            <p>
              You are currently ranked <span className="text-emerald-600 font-bold">#{userRankObj ? userRankObj.rank : 'N/A'}</span> out of <span className="font-bold text-gray-900">{leaderboardData.length}</span> live platform users
            </p>
          </motion.div>
        )}
      </div>
    </div>
  );
}