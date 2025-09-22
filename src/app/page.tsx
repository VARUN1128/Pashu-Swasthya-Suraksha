'use client';

import React, { useState, useEffect } from 'react';
import { useData } from '@/contexts/DataContext';
import Navigation from '@/components/Navigation';
import AuthForm from '@/components/AuthForm';
import AnalyticsDashboard from '@/components/AnalyticsDashboard';

export default function Home() {
  const { isAuthenticated } = useData();
  const [authMode, setAuthMode] = useState<'login' | 'signup'>('login');
  const [isClient, setIsClient] = useState(false);

  React.useEffect(() => {
    setIsClient(true);
  }, []);

  // Show loading state during hydration
  if (!isClient) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return (
      <AuthForm 
        mode={authMode} 
        onSwitchMode={() => setAuthMode(authMode === 'login' ? 'signup' : 'login')} 
      />
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />
      <AnalyticsDashboard />
    </div>
  );
}