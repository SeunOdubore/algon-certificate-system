// src/pages/admin/MasterAdminDashboard.tsx
import React, { useState } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';

const MasterAdminDashboard = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [stats] = useState({
    totalStates: 36,
    totalLgas: 774,
    totalLcdas: 123,
    activeLgAdmins: 897,
    pendingApplications: 142,
    approvedCertificates: 1205
  });

  const quickActions = [
    {
      title: 'Manage States',
      description: 'Add, edit, or deactivate states',
      onClick: () => navigate('/admin/states'),
      icon: (
        <svg className="h-6 w-6 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      )
    },
    {
      title: 'Manage LGAs/LCDAs',
      description: 'Configure local government areas and LCDAs',
      onClick: () => navigate('/admin/lgas'),
      icon: (
        <svg className="h-6 w-6 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m0 4h1m4-4h1m0 4h1m-6 8h1m0-4h1m4 4h1m0-4h1" />
        </svg>
      )
    },
    {
      title: 'Manage LG Admins',
      description: 'Create and oversee local government administrators',
      onClick: () => navigate('/admin/lg-admins'),
      icon: (
        <svg className="h-6 w-6 text-purple-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
        </svg>
      )
    },
    {
      title: 'System Requirements',
      description: 'Configure global application requirements',
      onClick: () => navigate('/admin/requirements'),
      icon: (
        <svg className="h-6 w-6 text-yellow-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
        </svg>
      )
    }
  ];

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Master Admin Dashboard</h1>
        <p className="text-gray-600">
          Welcome, {user?.firstName}! Manage ALGON system-wide configuration and oversight.
        </p>
      </div>

      {/* System Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card variant="elevated">
          <CardHeader>
            <CardTitle className="text-3xl font-bold text-blue-600">{stats.totalStates}</CardTitle>
            <p className="text-sm text-gray-600">States</p>
          </CardHeader>
        </Card>

        <Card variant="elevated">
          <CardHeader>
            <CardTitle className="text-3xl font-bold text-green-600">
              {stats.totalLgas}
            </CardTitle>
            <p className="text-sm text-gray-600">LGAs</p>
          </CardHeader>
        </Card>

        <Card variant="elevated">
          <CardHeader>
            <CardTitle className="text-3xl font-bold text-purple-600">
              {stats.totalLcdas}
            </CardTitle>
            <p className="text-sm text-gray-600">LCDAs</p>
          </CardHeader>
        </Card>

        <Card variant="elevated">
          <CardHeader>
            <CardTitle className="text-3xl font-bold text-gray-600">
              {stats.activeLgAdmins}
            </CardTitle>
            <p className="text-sm text-gray-600">Active LG Admins</p>
          </CardHeader>
        </Card>
      </div>

      {/* Quick Actions */}
      <Card>
        <CardHeader>
          <CardTitle>System Management</CardTitle>
          <p className="text-sm text-gray-600">Configure ALGON system-wide settings</p>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {quickActions.map((action, index) => (
              <div 
                key={index} 
                className="border border-gray-200 rounded-lg p-4 hover:bg-gray-50 transition cursor-pointer"
                onClick={action.onClick}
              >
                <div className="flex items-start">
                  <div className="flex-shrink-0">
                    {action.icon}
                  </div>
                  <div className="ml-4">
                    <h3 className="text-sm font-medium text-gray-900">{action.title}</h3>
                    <p className="mt-1 text-sm text-gray-600">{action.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Recent Activity */}
      <Card>
        <CardHeader>
          <CardTitle>Recent System Activity</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex items-center">
              <div className="bg-blue-100 p-2 rounded-full">
                <svg className="h-4 w-4 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                </svg>
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-900">New LG Admin created</p>
                <p className="text-sm text-gray-600">For Lagos Mainland LGA - 2 hours ago</p>
              </div>
            </div>
            
            <div className="flex items-center">
              <div className="bg-green-100 p-2 rounded-full">
                <svg className="h-4 w-4 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-900">State requirements updated</p>
                <p className="text-sm text-gray-600">National ID now mandatory - 1 day ago</p>
              </div>
            </div>
            
            <div className="flex items-center">
              <div className="bg-purple-100 p-2 rounded-full">
                <svg className="h-4 w-4 text-purple-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                </svg>
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-900">New LCDA created</p>
                <p className="text-sm text-gray-600">Ikeja LCDA in Lagos State - 3 days ago</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default MasterAdminDashboard;