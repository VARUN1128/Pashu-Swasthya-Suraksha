'use client';

import React, { useState, useEffect } from 'react';
import { useData } from '@/contexts/DataContext';
import Navigation from '@/components/Navigation';
import ReportingExport from '@/components/ReportingExport';

export default function ReportsPage() {
  const { isAuthenticated } = useData();
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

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
    return null;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />
      <ReportingExport />
    </div>
  );
}
