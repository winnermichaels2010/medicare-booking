import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export function ProtectedRoute({ children }) {
  const { currentUser, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-cyan-800"></div>
      </div>
    );
  }

  if (!currentUser) {
    return <Navigate to="/login" replace />;
  }

  return children;
}

export function AdminOnlyRoute({ children }) {
  const { currentUser, isAdmin, adminCodeVerified, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-cyan-800"></div>
      </div>
    );
  }

  // Allow if user is logged in with admin email OR has adminCodeVerified active
  // (adminCodeVerified handles the race condition when adminLogin sets it before isAdmin updates)
  if (!currentUser || (!isAdmin && !adminCodeVerified)) {
    return <Navigate to="/login" replace />;
  }

  return children;
}

export function AdminEmailOnlyRoute({ children }) {
  const { currentUser, isAdmin, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-cyan-800"></div>
      </div>
    );
  }

  // Only allow the user logged in with the specific admin email (headhead@gmail.com)
  // This is stricter than AdminOnlyRoute — adminCodeVerified users cannot access this
  if (!currentUser || !isAdmin || currentUser.email !== 'headhead@gmail.com') {
    return <Navigate to="/login" replace />;
  }

  return children;
}

export function SuperAdminRoute({ children }) {
  const { currentUser, isSuperAdmin, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-cyan-800"></div>
      </div>
    );
  }

  if (!currentUser || !isSuperAdmin) {
    return <Navigate to="/login" replace />;
  }

  return children;
}

export function AdminRoute({ children }) {
  const { currentUser, isAdmin, adminCodeVerified, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-cyan-800"></div>
      </div>
    );
  }

  // Allow access if:
  // 1. User entered the admin code AND is logged in (Firestore needs auth), OR
  // 2. User is logged in as admin email
  if (!(adminCodeVerified && currentUser) && !(currentUser && isAdmin)) {
    return <Navigate to="/login" replace />;
  }

  return children;
}
