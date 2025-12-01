/**
 * ProtectedRoute Component
 *
 * Wrapper component để bảo vệ routes dựa trên role/permissions.
 * Chỉ cho phép truy cập nếu user có role phù hợp.
 *
 * Usage:
 * <Route path="/admin" element={
 *   <ProtectedRoute allowedRoles={['admin']}>
 *     <AdminPanel />
 *   </ProtectedRoute>
 * } />
 */

import { Navigate, useLocation } from 'react-router-dom';
import PropTypes from 'prop-types';
import { useAuth } from '../contexts/AuthContext';
import { hasAnyRole, getUserRole } from '../utils/permissions';

/**
 * Protected Route Component
 */
export const ProtectedRoute = ({ children, allowedRoles }) => {
  const location = useLocation();
  const { isAuthenticated, loading, user } = useAuth();

  console.log('[ProtectedRoute] Check:', {
    path: location.pathname,
    loading,
    isAuthenticated,
    user: user?.email,
    role: user?.role,
    allowedRoles,
  });

  // Show nothing while checking authentication
  if (loading) {
    console.log('[ProtectedRoute] Loading... showing spinner');
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-forest-600"></div>
      </div>
    );
  }

  // Check authentication
  if (!isAuthenticated) {
    console.log('[ProtectedRoute] Not authenticated, redirecting to /login');
    // Redirect to login, save intended destination
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  // Check role authorization
  if (allowedRoles && allowedRoles.length > 0) {
    if (!hasAnyRole(allowedRoles)) {
      // User is authenticated but doesn't have required role
      const userRole = getUserRole();
      console.warn(
        `[ProtectedRoute] Access denied: User role '${userRole}' not in allowed roles:`,
        allowedRoles
      );

      // Redirect to unauthorized page
      return <Navigate to="/unauthorized" replace />;
    }
  }

  console.log('[ProtectedRoute] Authorized, rendering children');
  // User is authenticated and authorized
  return children;
};

ProtectedRoute.propTypes = {
  children: PropTypes.node.isRequired,
  allowedRoles: PropTypes.arrayOf(PropTypes.string),
};

ProtectedRoute.defaultProps = {
  allowedRoles: null, // null = allow all authenticated users
};

export default ProtectedRoute;
