import React, { useState, useEffect } from 'react';
import Manifest from '@mnfst/sdk';
import LandingPage from './screens/LandingPage';
import DashboardPage from './screens/DashboardPage';
import config from './constants';
import './index.css';

function App() {
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const manifest = new Manifest(config.APP_ID);

  useEffect(() => {
    // Check if a user is already logged in
    manifest.from('users').me()
      .then(userData => {
        if (userData) {
          setUser(userData);
        }
      })
      .catch(() => {
        setUser(null);
      })
      .finally(() => {
        setIsLoading(false);
      });
  }, []);

  const login = async (email, password) => {
    try {
      await manifest.login('users', email, password);
      const currentUser = await manifest.from('users').me();
      setUser(currentUser);
    } catch (error) {
      console.error("Login failed:", error);
      alert('Login failed. Please check your credentials.');
    }
  };

  const logout = async () => {
    await manifest.logout();
    setUser(null);
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <p className="text-gray-600">Loading Application...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white font-sans text-gray-900">
      {user ? (
        <DashboardPage user={user} onLogout={logout} manifest={manifest} />
      ) : (
        <LandingPage onLogin={() => login('demo@example.com', 'password')} />
      )}
    </div>
  );
}

export default App;
