import React, { useState, useEffect } from 'react';
import { AuthContainer } from './src/components/AuthContainer';
import Dashboard from './src/components/Dashboard';
import { Toaster } from 'react-hot-toast';

export default function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    const isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';
    setIsAuthenticated(isLoggedIn);
  }, []);

  const handleLoginSuccess = () => {
    localStorage.setItem('isLoggedIn', 'true');
    setIsAuthenticated(true);
  };

  const handleLogout = () => {
    localStorage.removeItem('isLoggedIn');
    setIsAuthenticated(false);
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-gray-50 flex flex-col justify-center items-center py-12 px-4 sm:px-6 lg:px-8">
        <AuthContainer onLoginSuccess={handleLoginSuccess} />
        <Toaster position="top-right" />
      </div>
    );
  }

  return (
    <>
      <Dashboard onLogout={handleLogout} />
      <Toaster position="top-right" />
    </>
  );
}
