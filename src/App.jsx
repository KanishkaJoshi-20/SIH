import React, { useEffect } from 'react';
import { AppProvider, useApp } from './contexts/AppContext';
import Header from './components/Layout/Header';
import WelcomeScreen from './components/Onboarding/WelcomeScreen';
import UserRegistration from './components/Onboarding/UserRegistration';
import ModuleSelection from './components/Onboarding/ModuleSelection';
import Dashboard from './components/Dashboard/Dashboard';
import ModuleContent from './components/Learning/ModuleContent';
import Quiz from './components/Learning/Quiz';
import Leaderboard from './components/Leaderboard/Leaderboard';
import TeacherDashboard from './components/Teacher/TeacherDashboard';
import { mockUser, mockProgress, mockModules } from './data/mockData';
import Alert from './components/Alert/Alert';
import Login from './components/Onboarding/Login';
import GovtGuidline from './components/Govt-Guidlines/GovtGuideline';

function AppContent() {
  const { state, dispatch } = useApp();
  const { currentView, user } = state;

  // Initialize with mock data for demo
  // useEffect(() => {
  //   // Simulate loading existing user data
  //   setTimeout(() => {
  //     dispatch({ type: 'SET_USER', payload: mockUser });
  //     dispatch({ type: 'SET_PROGRESS', payload: mockProgress });
  //     dispatch({ type: 'SET_MODULES', payload: mockModules });
  //     dispatch({ type: 'SET_VIEW', payload: 'dashboard' });
  //   }, 1000);
  // // }, [dispatch]);

  const renderCurrentView = () => {
    switch (currentView) {
      case 'onboarding':
        return <WelcomeScreen />;
      case 'user-registration':
        return <UserRegistration />;
      case 'module-selection':
        return <ModuleSelection />;
      case 'dashboard':
        return <Dashboard />;
      case 'module-content':
        return <ModuleContent />;
      case 'quiz':
        return <Quiz />;
      case 'leaderboard':
        return <Leaderboard />;
      case 'alerts':
        return <Alert />; 
      case 'teacher-dashboard':
        return <TeacherDashboard />;
      case 'login':
        return <Login />; 
      case 'guidelines':
        return <GovtGuidline />; 
      default:
        return <WelcomeScreen />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {user && currentView !== 'onboarding' && currentView !== 'user-registration' && currentView !== 'module-selection' && (
        <Header />
      )}
      <main>
        {renderCurrentView()}
      </main>
    </div>
  );
}

function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}

export default App;