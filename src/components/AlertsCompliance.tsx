'use client';

import React, { useState } from 'react';
import { 
  AlertTriangle, 
  CheckCircle, 
  XCircle, 
  Info, 
  Search,
  Clock,
  Shield,
  AlertCircle
} from 'lucide-react';
import { useData } from '@/contexts/DataContext';

const AlertsCompliance: React.FC = () => {
  const { alerts, resolveAlert, userRole } = useData();
  const [filter, setFilter] = useState<'all' | 'unresolved' | 'resolved'>('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [typeFilter, setTypeFilter] = useState<'all' | 'warning' | 'error' | 'success' | 'info'>('all');

  const filteredAlerts = alerts.filter(alert => {
    const matchesFilter = filter === 'all' || 
      (filter === 'unresolved' && !alert.resolved) || 
      (filter === 'resolved' && alert.resolved);
    
    const matchesSearch = alert.message.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesType = typeFilter === 'all' || alert.type === typeFilter;
    
    return matchesFilter && matchesSearch && matchesType;
  });

  const getAlertIcon = (type: string) => {
    switch (type) {
      case 'error':
        return <XCircle className="h-5 w-5 text-red-500" />;
      case 'warning':
        return <AlertTriangle className="h-5 w-5 text-yellow-500" />;
      case 'success':
        return <CheckCircle className="h-5 w-5 text-green-500" />;
      case 'info':
        return <Info className="h-5 w-5 text-blue-500" />;
      default:
        return <AlertCircle className="h-5 w-5 text-gray-500" />;
    }
  };

  const getAlertStyles = (type: string, resolved: boolean) => {
    if (resolved) {
      return 'bg-gray-50 border-gray-200';
    }
    
    switch (type) {
      case 'error':
        return 'bg-red-50 border-red-200';
      case 'warning':
        return 'bg-yellow-50 border-yellow-200';
      case 'success':
        return 'bg-green-50 border-green-200';
      case 'info':
        return 'bg-blue-50 border-blue-200';
      default:
        return 'bg-gray-50 border-gray-200';
    }
  };

  const getTypeBadgeStyles = (type: string) => {
    switch (type) {
      case 'error':
        return 'bg-red-100 text-red-800';
      case 'warning':
        return 'bg-yellow-100 text-yellow-800';
      case 'success':
        return 'bg-green-100 text-green-800';
      case 'info':
        return 'bg-blue-100 text-blue-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const unresolvedCount = alerts.filter(alert => !alert.resolved).length;
  const errorCount = alerts.filter(alert => alert.type === 'error' && !alert.resolved).length;
  const warningCount = alerts.filter(alert => alert.type === 'warning' && !alert.resolved).length;

  return (
    <div className="p-4 sm:p-6 space-y-4 sm:space-y-6">
      <div className="mb-6 sm:mb-8">
        <h1 className="text-xl sm:text-2xl font-bold text-gray-900 flex items-center">
          <Shield className="h-5 w-5 sm:h-6 sm:w-6 mr-2 text-blue-600" />
          <span className="hidden sm:inline">
            {userRole === 'auditor' ? 'AMR/MRL Compliance Monitoring' : 'AMR/MRL Alerts & Notifications'}
          </span>
          <span className="sm:hidden">
            {userRole === 'auditor' ? 'AMR/MRL Monitoring' : 'AMR/MRL Alerts'}
          </span>
        </h1>
        <p className="text-sm sm:text-base text-gray-600 mt-2">
          {userRole === 'auditor' 
            ? 'Monitor antimicrobial resistance patterns, MRL violations, and compliance alerts'
            : 'View antimicrobial usage alerts, MRL compliance notifications, and AMR risk warnings'
          }
        </p>
      </div>

      {/* Alert Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6">
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 sm:p-6">
          <div className="flex items-center">
            <div className="p-2 sm:p-3 rounded-lg bg-red-100">
              <AlertTriangle className="h-5 w-5 sm:h-6 sm:w-6 text-red-600" />
            </div>
            <div className="ml-3 sm:ml-4">
              <p className="text-xs sm:text-sm font-medium text-gray-600">MRL Violations</p>
              <p className="text-xl sm:text-2xl font-semibold text-gray-900">{unresolvedCount}</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 sm:p-6">
          <div className="flex items-center">
            <div className="p-2 sm:p-3 rounded-lg bg-yellow-100">
              <AlertCircle className="h-5 w-5 sm:h-6 sm:w-6 text-yellow-600" />
            </div>
            <div className="ml-3 sm:ml-4">
              <p className="text-xs sm:text-sm font-medium text-gray-600">AMR Risk Warnings</p>
              <p className="text-xl sm:text-2xl font-semibold text-gray-900">{warningCount}</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 sm:p-6">
          <div className="flex items-center">
            <div className="p-2 sm:p-3 rounded-lg bg-red-100">
              <XCircle className="h-5 w-5 sm:h-6 sm:w-6 text-red-600" />
            </div>
            <div className="ml-3 sm:ml-4">
              <p className="text-xs sm:text-sm font-medium text-gray-600">Critical MRL Violations</p>
              <p className="text-xl sm:text-2xl font-semibold text-gray-900">{errorCount}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 sm:p-6">
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="flex-1">
            <div className="relative">
              <Search className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search MRL/AMR alerts..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
            </div>
          </div>
          
          <div className="flex gap-2">
            <select
              value={filter}
              onChange={(e) => setFilter(e.target.value as 'all' | 'unresolved' | 'resolved')}
              className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            >
              <option value="all">All MRL/AMR Alerts</option>
              <option value="unresolved">Active Violations</option>
              <option value="resolved">Resolved Issues</option>
            </select>
            
            <select
              value={typeFilter}
              onChange={(e) => setTypeFilter(e.target.value as 'all' | 'warning' | 'error' | 'success' | 'info')}
              className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            >
              <option value="all">All Alert Types</option>
              <option value="error">MRL Violations</option>
              <option value="warning">AMR Warnings</option>
              <option value="success">Compliance Success</option>
              <option value="info">Surveillance Info</option>
            </select>
          </div>
        </div>
      </div>

      {/* Alerts List */}
      <div className="space-y-4">
        {filteredAlerts.length === 0 ? (
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-12 text-center">
            <AlertTriangle className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">No MRL/AMR alerts found</h3>
            <p className="text-gray-600">
              {filter === 'unresolved' 
                ? 'No active MRL violations or AMR warnings at this time.'
                : 'No alerts match your current filters.'
              }
            </p>
          </div>
        ) : (
          filteredAlerts.map((alert) => (
            <div
              key={alert.id}
              className={`bg-white rounded-lg shadow-sm border p-6 ${getAlertStyles(alert.type, alert.resolved)}`}
            >
              <div className="flex items-start justify-between">
                <div className="flex items-start space-x-3">
                  {getAlertIcon(alert.type)}
                  <div className="flex-1">
                    <div className="flex items-center space-x-2 mb-2">
                      <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getTypeBadgeStyles(alert.type)}`}>
                        {alert.type.toUpperCase()}
                      </span>
                      {alert.resolved && (
                        <span className="inline-flex px-2 py-1 text-xs font-semibold rounded-full bg-gray-100 text-gray-800">
                          RESOLVED
                        </span>
                      )}
                    </div>
                    <p className="text-gray-900 font-medium">{alert.message}</p>
                    <div className="flex items-center text-sm text-gray-500 mt-2">
                      <Clock className="h-4 w-4 mr-1" />
                      {new Date(alert.timestamp).toLocaleString()}
                    </div>
                  </div>
                </div>
                
                {!alert.resolved && userRole === 'user' && (
                  <button
                    onClick={() => resolveAlert(alert.id)}
                    className="ml-4 px-3 py-1 text-sm font-medium text-blue-600 hover:text-blue-800 hover:bg-blue-50 rounded-md transition-colors"
                  >
                    Mark as Resolved
                  </button>
                )}
              </div>
            </div>
          ))
        )}
      </div>

      {/* Compliance Guidelines */}
      {userRole === 'auditor' && (
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">AMR/MRL Compliance Guidelines</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h4 className="font-medium text-gray-900 mb-2">MRL Withdrawal Periods</h4>
              <ul className="text-sm text-gray-600 space-y-1">
                <li>• Oxytetracycline: 7 days for milk, 28 days for meat</li>
                <li>• Penicillin: 2 days for milk, 10 days for meat</li>
                <li>• Ciprofloxacin: 3 days for milk, 14 days for meat</li>
                <li>• Enrofloxacin: 2 days for milk, 7 days for meat</li>
              </ul>
            </div>
            <div>
              <h4 className="font-medium text-gray-900 mb-2">AMR Risk Assessment</h4>
              <ul className="text-sm text-gray-600 space-y-1">
                <li>• High usage (&gt;₹10,000) triggers AMR risk assessment</li>
                <li>• Emergency treatments require immediate reporting</li>
                <li>• Regular surveillance testing mandatory</li>
                <li>• Farm certification required for compliance</li>
              </ul>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AlertsCompliance;
