// src/pages/admin/LGAdminDashboard.tsx
import React, { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { getApplications, approveApplication } from '../../api/applications';
import { Application } from '../../types';
import { Card, CardHeader, CardTitle, CardContent } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { useAuth } from '../../hooks/useAuth';
import { Toast } from '../../components/ui/Toast';

const LGAdminDashboard = () => {
  const { user } = useAuth();
  const queryClient = useQueryClient();
  const [toast, setToast] = useState<{ id: string; title: string; description: string; variant: 'success' | 'error' } | null>(null);

  const { data: applications = [], isLoading, isError } = useQuery({
    queryKey: ['applications'],
    queryFn: getApplications,
    enabled: !!user?.localGovId,
  });

  const approveMutation = useMutation({
    mutationFn: approveApplication,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['applications'] });
      setToast({
        id: 'approve-success',
        title: 'Success',
        description: 'Application approved successfully',
        variant: 'success'
      });
    },
    onError: () => {
      setToast({
        id: 'approve-error',
        title: 'Error',
        description: 'Failed to approve application',
        variant: 'error'
      });
    }
  });

  const handleApprove = (id: number) => {
    approveMutation.mutate(id);
  };

  if (isLoading) {
    return (
      <div className="p-6">
        <Card>
          <CardContent className="flex justify-center py-12">
            <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-blue-600"></div>
          </CardContent>
        </Card>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="p-6">
        <Card>
          <CardContent className="text-center py-8">
            <p className="text-red-600">Failed to load applications. Please try again.</p>
          </CardContent>
        </Card>
      </div>
    );
  }

  const pendingApplications = applications.filter(app => app.status === 'PENDING');
  const approvedApplications = applications.filter(app => app.status === 'APPROVED');

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">LG Admin Dashboard</h1>
        <p className="text-gray-600">
          Manage certificate applications for {user?.localGovId ? 'your local government' : 'all LGAs'}
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card variant="elevated">
          <CardHeader>
            <CardTitle className="text-3xl font-bold text-blue-600">
              {pendingApplications.length}
            </CardTitle>
            <p className="text-sm text-gray-600">Pending Applications</p>
          </CardHeader>
        </Card>

        <Card variant="elevated">
          <CardHeader>
            <CardTitle className="text-3xl font-bold text-green-600">
              {approvedApplications.length}
            </CardTitle>
            <p className="text-sm text-gray-600">Approved Certificates</p>
          </CardHeader>
        </Card>

        <Card variant="elevated">
          <CardHeader>
            <CardTitle className="text-3xl font-bold text-gray-600">
              {applications.length}
            </CardTitle>
            <p className="text-sm text-gray-600">Total Applications</p>
          </CardHeader>
        </Card>
      </div>

      {/* Applications Table */}
      <Card>
        <CardHeader>
          <CardTitle>Pending Applications</CardTitle>
        </CardHeader>
        <CardContent>
          {pendingApplications.length === 0 ? (
            <div className="text-center py-8 text-gray-500">
              No pending applications
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Applicant
                    </th>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Village / LGA
                    </th>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Submitted
                    </th>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {pendingApplications.map((app) => (
                    <tr key={app.id} className="hover:bg-gray-50">
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="font-medium text-gray-900">{app.fullName}</div>
                        <div className="text-sm text-gray-500">{app.email}</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div>{app.village}</div>
                        <div className="text-sm text-gray-500">{app.localGovernment.name}</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        {new Date(app.createdAt).toLocaleDateString()}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                        <Button
                          variant="primary"
                          size="sm"
                          onClick={() => handleApprove(app.id)}
                          isLoading={approveMutation.isPending}
                          disabled={approveMutation.isPending}
                        >
                          Approve
                        </Button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Toast Notification */}
      {toast && (
        <div className="fixed bottom-4 right-4 z-50">
          <Toast
            id={toast.id}
            title={toast.title}
            description={toast.description}
            variant={toast.variant}
            onOpenChange={(open) => !open && setToast(null)}
          />
        </div>
      )}
    </div>
  );
};

export default LGAdminDashboard;