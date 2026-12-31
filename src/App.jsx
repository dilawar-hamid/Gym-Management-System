
import { useState } from 'react';

import LoginPage from './pages/auth/LoginPage';
import QuickSetup from './pages/setup/QuickSetup';
import Dashboard from './pages/dashboard/Dashboard';

const STORAGE_KEY = 'gym-management-setup';

function App() {
  const [page, setPage] = useState('login');

  const [gymData, setGymData] = useState(() => {
    try {
      const savedData = window.localStorage.getItem(STORAGE_KEY);
      return savedData ? JSON.parse(savedData) : null;
    } catch (error) {
      console.error('Could not read saved gym setup:', error);
      return null;
    }
  });

  const handleLogin = () => {
    setPage(gymData ? 'dashboard' : 'setup');
  };

  const handleSetupComplete = (values) => {
    try {
      window.localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(values)
      );
    } catch (error) {
      console.error('Could not save gym setup:', error);
    }

    setGymData(values);
    setPage('dashboard');
  };

  const handleLogout = () => {
    setPage('login');
  };

  if (page === 'setup') {
    return (
      <QuickSetup onComplete={handleSetupComplete} />
    );
  }

  if (page === 'dashboard') {
    return (
      <Dashboard
        gymData={gymData}
        onLogout={handleLogout}
      />
    );
  }

  return (
    <LoginPage onLogin={handleLogin} />
  );
}

export default App;
