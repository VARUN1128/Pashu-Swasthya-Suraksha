'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { 
  Home, 
  Plus, 
  BarChart3, 
  AlertTriangle, 
  FileText, 
  Shield, 
  LogOut,
  User,
  Settings
} from 'lucide-react';
import { useData } from '@/contexts/DataContext';

const Navigation: React.FC = () => {
  const pathname = usePathname();
  const { userRole, setUserRole, setAuthenticated, isAuthenticated } = useData();

  const handleLogout = () => {
    setAuthenticated(false);
  };

  const toggleRole = () => {
    setUserRole(userRole === 'user' ? 'auditor' : 'user');
  };

  if (!isAuthenticated) return null;

  const userNavItems = [
    { href: '/', label: 'Dashboard', icon: Home },
    { href: '/data-entry', label: 'Data Entry', icon: Plus },
    { href: '/analytics', label: 'Analytics', icon: BarChart3 },
    { href: '/alerts', label: 'Alerts', icon: AlertTriangle },
    { href: '/reports', label: 'Reports', icon: FileText },
  ];

  const auditorNavItems = [
    { href: '/', label: 'Audit Dashboard', icon: Shield },
    { href: '/analytics', label: 'Analytics', icon: BarChart3 },
    { href: '/alerts', label: 'Compliance', icon: AlertTriangle },
    { href: '/reports', label: 'Audit Reports', icon: FileText },
  ];

  const navItems = userRole === 'user' ? userNavItems : auditorNavItems;

  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <nav className="bg-white shadow-sm border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex">
            <div className="flex-shrink-0 flex items-center">
              <Shield className="h-8 w-8 text-blue-600" />
              <span className="ml-2 text-lg sm:text-xl font-bold text-gray-900">
                <span className="hidden sm:inline">Pashu Swasthya Suraksha</span>
                <span className="sm:hidden">PSS</span>
              </span>
            </div>
            <div className="hidden sm:ml-6 sm:flex sm:space-x-8">
              {navItems.map((item) => {
                const Icon = item.icon;
                const isActive = pathname === item.href;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`inline-flex items-center px-1 pt-1 border-b-2 text-sm font-medium ${
                      isActive
                        ? 'border-blue-500 text-gray-900'
                        : 'border-transparent text-gray-500 hover:border-gray-300 hover:text-gray-700'
                    }`}
                  >
                    <Icon className="h-4 w-4 mr-2" />
                    {item.label}
                  </Link>
                );
              })}
            </div>
          </div>
          
          <div className="flex items-center space-x-2 sm:space-x-4">
            <button
              onClick={toggleRole}
              className={`hidden sm:flex px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                userRole === 'auditor'
                  ? 'bg-purple-100 text-purple-700 hover:bg-purple-200'
                  : 'bg-blue-100 text-blue-700 hover:bg-blue-200'
              }`}
            >
              <User className="h-4 w-4 mr-1" />
              {userRole === 'user' ? 'Switch to Auditor' : 'Switch to User'}
            </button>
            
            <button
              onClick={handleLogout}
              className="inline-flex items-center px-2 sm:px-3 py-2 border border-transparent text-sm font-medium rounded-md text-gray-500 hover:text-gray-700 hover:bg-gray-100"
            >
              <LogOut className="h-4 w-4 sm:mr-1" />
              <span className="hidden sm:inline">Logout</span>
            </button>

            {/* Mobile menu button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="sm:hidden inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-gray-500 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-blue-500"
            >
              <span className="sr-only">Open main menu</span>
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {isMobileMenuOpen && (
          <div className="sm:hidden">
            <div className="pt-2 pb-3 space-y-1">
              {navItems.map((item) => {
                const Icon = item.icon;
                const isActive = pathname === item.href;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className={`block pl-3 pr-4 py-2 border-l-4 text-base font-medium ${
                      isActive
                        ? 'bg-blue-50 border-blue-500 text-blue-700'
                        : 'border-transparent text-gray-500 hover:bg-gray-50 hover:border-gray-300 hover:text-gray-700'
                    }`}
                  >
                    <div className="flex items-center">
                      <Icon className="h-5 w-5 mr-3" />
                      {item.label}
                    </div>
                  </Link>
                );
              })}
              <div className="border-t border-gray-200 pt-4">
                <button
                  onClick={() => {
                    toggleRole();
                    setIsMobileMenuOpen(false);
                  }}
                  className={`block w-full text-left pl-3 pr-4 py-2 text-base font-medium ${
                    userRole === 'auditor'
                      ? 'text-purple-700 bg-purple-50'
                      : 'text-blue-700 bg-blue-50'
                  }`}
                >
                  <div className="flex items-center">
                    <User className="h-5 w-5 mr-3" />
                    {userRole === 'user' ? 'Switch to Auditor' : 'Switch to User'}
                  </div>
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navigation;
