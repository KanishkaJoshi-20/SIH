import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Users, BookOpen, FileText, BarChart3, Plus, Search, Filter } from 'lucide-react';
import { useApp } from '../../contexts/AppContext';

export default function TeacherDashboard() {
  const { state } = useApp();
  const { user, language, modules } = state;
  
  const [activeTab, setActiveTab] = useState('overview');

  const text = {
    en: {
      dashboard: 'Teacher Dashboard',
      welcome: 'Welcome back',
      overview: 'Overview',
      assignments: 'Assignments',
      students: 'Students',
      analytics: 'Analytics',
      totalStudents: 'Total Students',
      activeAssignments: 'Active Assignments',
      completedModules: 'Modules Completed',
      avgScore: 'Average Score',
      createAssignment: 'Create Assignment',
      viewAll: 'View All',
      recentActivity: 'Recent Activity',
      topPerformers: 'Top Performers'
    },
    hi: {
      dashboard: 'शिक्षक डैशबोर्ड',
      welcome: 'वापसी पर स्वागत',
      overview: 'अवलोकन',
      assignments: 'असाइनमेंट',
      students: 'छात्र',
      analytics: 'विश्लेषण',
      totalStudents: 'कुल छात्र',
      activeAssignments: 'सक्रिय असाइनमेंट',
      completedModules: 'पूर्ण मॉड्यूल',
      avgScore: 'औसत स्कोर',
      createAssignment: 'असाइनमेंट बनाएं',
      viewAll: 'सभी देखें',
      recentActivity: 'हाल की गतिविधि',
      topPerformers: 'शीर्ष प्रदर्शनकर्ता'
    }
  };

  const stats = [
    {
      title: text[language].totalStudents,
      value: '156',
      icon: Users,
      color: 'bg-blue-500',
      bgColor: 'bg-blue-50',
      textColor: 'text-blue-700'
    },
    {
      title: text[language].activeAssignments,
      value: '12',
      icon: FileText,
      color: 'bg-emerald-500',
      bgColor: 'bg-emerald-50',
      textColor: 'text-emerald-700'
    },
    {
      title: text[language].completedModules,
      value: '89',
      icon: BookOpen,
      color: 'bg-purple-500',
      bgColor: 'bg-purple-50',
      textColor: 'text-purple-700'
    },
    {
      title: text[language].avgScore,
      value: '87%',
      icon: BarChart3,
      color: 'bg-orange-500',
      bgColor: 'bg-orange-50',
      textColor: 'text-orange-700'
    }
  ];

  const recentActivities = [
    { student: 'Priya Sharma', action: 'Completed Flood Basics Module', time: '2 hours ago' },
    { student: 'Rahul Singh', action: 'Started Earthquake Preparedness', time: '4 hours ago' },
    { student: 'Sneha Patel', action: 'Achieved 7-day streak', time: '6 hours ago' },
    { student: 'Arjun Mehta', action: 'Completed Fire Safety Quiz', time: '1 day ago' }
  ];

  const topPerformers = [
    { name: 'Alex Kumar', points: 1250, progress: 95 },
    { name: 'Priya Sharma', points: 1180, progress: 87 },
    { name: 'Rahul Singh', points: 1050, progress: 82 }
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          className="mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            {text[language].welcome}, {user?.name}! 👨‍🏫
          </h1>
          <p className="text-gray-600">Manage your students' disaster preparedness learning journey</p>
        </motion.div>

        {/* Navigation Tabs */}
        <motion.div
          className="mb-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          <div className="border-b border-gray-200">
            <nav className="-mb-px flex space-x-8">
              {[
                { id: 'overview', label: text[language].overview },
                { id: 'assignments', label: text[language].assignments },
                { id: 'students', label: text[language].students },
                { id: 'analytics', label: text[language].analytics }
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`py-2 px-1 border-b-2 font-medium text-sm transition-colors ${
                    activeTab === tab.id
                      ? 'border-emerald-500 text-emerald-600'
                      : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </nav>
          </div>
        </motion.div>

        {/* Overview Tab */}
        {activeTab === 'overview' && (
          <div className="space-y-8">
            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {stats.map((stat, index) => (
                <motion.div
                  key={stat.title}
                  className="bg-white rounded-xl shadow-sm p-6 border border-gray-200"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 + index * 0.1 }}
                  whileHover={{ scale: 1.02 }}
                >
                  <div className="flex items-center">
                    <div className={`p-2 rounded-lg ${stat.bgColor}`}>
                      <stat.icon className={`h-6 w-6 ${stat.color.replace('bg-', 'text-')}`} />
                    </div>
                    <div className="ml-4">
                      <p className="text-sm font-medium text-gray-600">{stat.title}</p>
                      <p className={`text-2xl font-bold ${stat.textColor}`}>{stat.value}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            <div className="grid lg:grid-cols-2 gap-8">
              {/* Recent Activity */}
              <motion.div
                className="bg-white rounded-xl shadow-sm border border-gray-200"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.7 }}
              >
                <div className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-lg font-semibold text-gray-900">
                      {text[language].recentActivity}
                    </h3>
                    <button className="text-emerald-600 hover:text-emerald-700 text-sm font-medium">
                      {text[language].viewAll}
                    </button>
                  </div>
                  
                  <div className="space-y-4">
                    {recentActivities.map((activity, index) => (
                      <motion.div
                        key={index}
                        className="flex items-start space-x-3 p-3 hover:bg-gray-50 rounded-lg transition-colors"
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.8 + index * 0.1 }}
                      >
                        <div className="w-8 h-8 bg-gradient-to-br from-emerald-400 to-blue-500 rounded-full flex items-center justify-center">
                          <span className="text-white text-xs font-bold">
                            {activity.student.split(' ').map(n => n[0]).join('')}
                          </span>
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium text-gray-900">{activity.student}</p>
                          <p className="text-sm text-gray-600">{activity.action}</p>
                          <p className="text-xs text-gray-500">{activity.time}</p>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </motion.div>

              {/* Top Performers */}
              <motion.div
                className="bg-white rounded-xl shadow-sm border border-gray-200"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.7 }}
              >
                <div className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-lg font-semibold text-gray-900">
                      {text[language].topPerformers}
                    </h3>
                    <button className="text-emerald-600 hover:text-emerald-700 text-sm font-medium">
                      {text[language].viewAll}
                    </button>
                  </div>
                  
                  <div className="space-y-4">
                    {topPerformers.map((performer, index) => (
                      <motion.div
                        key={index}
                        className="flex items-center justify-between p-3 hover:bg-gray-50 rounded-lg transition-colors"
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.8 + index * 0.1 }}
                      >
                        <div className="flex items-center space-x-3">
                          <div className="w-8 h-8 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full flex items-center justify-center">
                            <span className="text-white text-xs font-bold">#{index + 1}</span>
                          </div>
                          <div>
                            <p className="text-sm font-medium text-gray-900">{performer.name}</p>
                            <p className="text-xs text-gray-600">{performer.points} points</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="text-sm font-semibold text-emerald-600">{performer.progress}%</p>
                          <div className="w-16 bg-gray-200 rounded-full h-2 mt-1">
                            <div
                              className="bg-emerald-500 h-2 rounded-full"
                              style={{ width: `${performer.progress}%` }}
                            ></div>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Quick Actions */}
            <motion.div
              className="bg-white rounded-xl shadow-sm border border-gray-200 p-6"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.9 }}
            >
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {[
                  { title: 'Create New Assignment', icon: Plus, color: 'bg-emerald-500' },
                  { title: 'View Student Progress', icon: BarChart3, color: 'bg-blue-500' },
                  { title: 'Generate Report', icon: FileText, color: 'bg-purple-500' }
                ].map((action, index) => (
                  <motion.button
                    key={action.title}
                    className="flex items-center space-x-3 p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 1 + index * 0.1 }}
                  >
                    <div className={`p-2 rounded-lg ${action.color}`}>
                      <action.icon className="h-5 w-5 text-white" />
                    </div>
                    <span className="font-medium text-gray-900">{action.title}</span>
                  </motion.button>
                ))}
              </div>
            </motion.div>
          </div>
        )}

        {/* Other tabs placeholder */}
        {activeTab !== 'overview' && (
          <motion.div
            className="bg-white rounded-xl shadow-sm border border-gray-200 p-8 text-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
          >
            <div className="text-6xl mb-4">🚧</div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">
              {text[language][activeTab]} Section
            </h3>
            <p className="text-gray-600">
              This section is under development. More features coming soon!
            </p>
          </motion.div>
        )}
      </div>
    </div>
  );
}