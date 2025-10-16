// src/components/auth/AuthGuard.tsx
import { ReactNode, useContext } from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { AuthContext } from '../../context/AuthContext';
import { User } from '../../types';

interface AuthGuardProps {
  children: (user: User) => ReactNode;
  allowedRoles?: ('MASTER_ADMIN' | 'LG_ADMIN')[];
}

export const AuthGuard = ({ children, allowedRoles }: AuthGuardProps) => {
  const { user, loading } = useContext(AuthContext);
  const location = useLocation();

  // Show nothing while checking auth status
  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  // Redirect to login if not authenticated
  if (!user) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  // Check role-based access if roles are specified
  if (allowedRoles && !allowedRoles.includes(user.role)) {
    // Redirect LG Admins to their dashboard, Master Admins to theirs
    return <Navigate to="/dashboard" replace />;
  }

  // Render children with user context
  return <>{children(user)}</>;
};