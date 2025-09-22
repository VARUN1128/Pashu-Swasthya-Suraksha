'use client';

import React, { createContext, useContext, useState, useCallback } from 'react';

export interface DataEntry {
  id: string;
  name: string;
  email: string;
  amount: number;
  date: string;
  category: string;
  description?: string;
  status: 'pending' | 'approved' | 'rejected';
  createdAt: string;
}

export interface Alert {
  id: string;
  type: 'warning' | 'error' | 'success' | 'info';
  message: string;
  timestamp: string;
  resolved: boolean;
}

interface DataContextType {
  entries: DataEntry[];
  alerts: Alert[];
  userRole: 'user' | 'auditor';
  isAuthenticated: boolean;
  addEntry: (entry: Omit<DataEntry, 'id' | 'createdAt' | 'status'>) => void;
  updateEntry: (id: string, updates: Partial<DataEntry>) => void;
  deleteEntry: (id: string) => void;
  addAlert: (alert: Omit<Alert, 'id' | 'timestamp'>) => void;
  resolveAlert: (id: string) => void;
  setUserRole: (role: 'user' | 'auditor') => void;
  setAuthenticated: (auth: boolean) => void;
  exportToCSV: () => string;
}

const DataContext = createContext<DataContextType | undefined>(undefined);

export const useData = () => {
  const context = useContext(DataContext);
  if (!context) {
    throw new Error('useData must be used within a DataProvider');
  }
  return context;
};

export const DataProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isClient, setIsClient] = useState(false);
  const [entries, setEntries] = useState<DataEntry[]>([
    {
      id: '1',
      name: 'Dr. Rajesh Kumar',
      email: 'rajesh.kumar@veterinary.com',
      amount: 5000,
      date: '2024-01-15',
      category: 'Antimicrobial Treatment',
      description: 'Oxytetracycline treatment - 25 cattle, MRL withdrawal period: 7 days',
      status: 'approved',
      createdAt: '2024-01-15T10:30:00Z'
    },
    {
      id: '2',
      name: 'Dr. Priya Sharma',
      email: 'priya.sharma@animalhealth.gov',
      amount: 15000,
      date: '2024-01-14',
      category: 'AMR Surveillance',
      description: 'Antimicrobial resistance testing - District level monitoring',
      status: 'pending',
      createdAt: '2024-01-14T14:20:00Z'
    },
    {
      id: '3',
      name: 'Dr. Amit Patel',
      email: 'amit.patel@livestock.com',
      amount: 2500,
      date: '2024-01-13',
      category: 'MRL Compliance Check',
      description: 'Residue testing for dairy cattle - Penicillin treatment',
      status: 'approved',
      createdAt: '2024-01-13T09:15:00Z'
    },
    {
      id: '4',
      name: 'Dr. Sunita Singh',
      email: 'sunita.singh@veterinary.com',
      amount: 75000,
      date: '2024-01-12',
      category: 'Emergency AMU',
      description: 'Large-scale antimicrobial treatment - Ciprofloxacin for outbreak control',
      status: 'pending',
      createdAt: '2024-01-12T16:45:00Z'
    },
    {
      id: '5',
      name: 'Dr. Vikram Reddy',
      email: 'vikram.reddy@farms.com',
      amount: 12000,
      date: '2024-01-11',
      category: 'Withdrawal Period Monitoring',
      description: 'MRL compliance tracking - 100 poultry birds, Enrofloxacin treatment',
      status: 'approved',
      createdAt: '2024-01-11T14:30:00Z'
    },
    {
      id: '6',
      name: 'Dr. Kavita Joshi',
      email: 'kavita.joshi@dairy.com',
      amount: 8500,
      date: '2024-01-10',
      category: 'Antimicrobial Stewardship',
      description: 'Controlled antimicrobial use - Dairy farm, 50 cows, Amoxicillin',
      status: 'pending',
      createdAt: '2024-01-10T11:20:00Z'
    }
  ]);
  const [alerts, setAlerts] = useState<Alert[]>([
    {
      id: '1',
      type: 'error',
      message: 'MRL VIOLATION ALERT: Ciprofloxacin treatment - Withdrawal period not completed before milk collection',
      timestamp: '2024-01-12T16:45:00Z',
      resolved: false
    },
    {
      id: '2',
      type: 'warning',
      message: 'AMR RISK: High antimicrobial usage detected - ₹75,000 emergency treatment',
      timestamp: '2024-01-12T16:45:00Z',
      resolved: false
    },
    {
      id: '3',
      type: 'warning',
      message: 'MRL COMPLIANCE: Oxytetracycline withdrawal period ends in 2 days - Monitor milk collection',
      timestamp: '2024-01-14T14:20:00Z',
      resolved: false
    },
    {
      id: '4',
      type: 'info',
      message: 'AMR SURVEILLANCE: Resistance testing completed for District 12',
      timestamp: '2024-01-14T14:20:00Z',
      resolved: false
    },
    {
      id: '5',
      type: 'success',
      message: 'MRL COMPLIANCE: Penicillin treatment - Withdrawal period completed successfully',
      timestamp: '2024-01-15T10:30:00Z',
      resolved: true
    },
    {
      id: '6',
      type: 'warning',
      message: 'AMR STEWARDSHIP: Unusual antimicrobial usage pattern detected in Farm ID: FARM-001',
      timestamp: '2024-01-10T11:20:00Z',
      resolved: false
    }
  ]);
  const [userRole, setUserRole] = useState<'user' | 'auditor'>('user');
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  // Handle client-side hydration
  React.useEffect(() => {
    setIsClient(true);
  }, []);

  const addEntry = useCallback((entryData: Omit<DataEntry, 'id' | 'createdAt' | 'status'>) => {
    const newEntry: DataEntry = {
      ...entryData,
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
      status: 'pending',
    };
    
    setEntries(prev => [newEntry, ...prev]);
    
    // Add validation alerts
    if (entryData.amount > 10000) {
      addAlert({
        type: 'warning',
        message: `High amount entry detected: $${entryData.amount}`,
        resolved: false,
      });
    }
    
    if (entryData.amount < 0) {
      addAlert({
        type: 'error',
        message: 'Negative amount entry detected',
        resolved: false,
      });
    }
  }, []);

  const updateEntry = useCallback((id: string, updates: Partial<DataEntry>) => {
    setEntries(prev => prev.map(entry => 
      entry.id === id ? { ...entry, ...updates } : entry
    ));
  }, []);

  const deleteEntry = useCallback((id: string) => {
    setEntries(prev => prev.filter(entry => entry.id !== id));
  }, []);

  const addAlert = useCallback((alertData: Omit<Alert, 'id' | 'timestamp'>) => {
    const newAlert: Alert = {
      ...alertData,
      id: Date.now().toString(),
      timestamp: new Date().toISOString(),
    };
    setAlerts(prev => [newAlert, ...prev]);
  }, []);

  const resolveAlert = useCallback((id: string) => {
    setAlerts(prev => prev.map(alert => 
      alert.id === id ? { ...alert, resolved: true } : alert
    ));
  }, []);

  const setAuthenticated = useCallback((auth: boolean) => {
    setIsAuthenticated(auth);
  }, []);

  const exportToCSV = useCallback(() => {
    const headers = ['ID', 'Name', 'Email', 'Amount', 'Date', 'Category', 'Description', 'Status', 'Created At'];
    const csvContent = [
      headers.join(','),
      ...entries.map(entry => [
        entry.id,
        `"${entry.name}"`,
        `"${entry.email}"`,
        entry.amount,
        entry.date,
        `"${entry.category}"`,
        `"${entry.description || ''}"`,
        entry.status,
        entry.createdAt
      ].join(','))
    ].join('\n');
    
    return csvContent;
  }, [entries]);

  const value: DataContextType = {
    entries,
    alerts,
    userRole,
    isAuthenticated,
    addEntry,
    updateEntry,
    deleteEntry,
    addAlert,
    resolveAlert,
    setUserRole,
    setAuthenticated,
    exportToCSV,
  };

  return (
    <DataContext.Provider value={value}>
      {children}
    </DataContext.Provider>
  );
};
