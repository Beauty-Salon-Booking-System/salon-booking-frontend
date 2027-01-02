
import { Navigate, Outlet, useLocation } from "react-router-dom";

import { homeFor } from "../utils/auth";
import { useAuth } from "../context/AuthContext";

export default function RoleRoute({ allow = [] }) {
  const location = useLocation();
  const { loading, isAuthenticated, role } = useAuth();

  if (loading) return <div className="p-6 text-sm text-stone-500">Checking your session...</div>;

  // Check login
  if (!isAuthenticated) {
    return (
      <Navigate
        to="/login"
        replace
        state={{ from: location }}
      />
    );
  }

  // Check role
  if (!role) {
    return <Navigate to="/login" replace />;
  }

  // Admin has full access
  if (role === "admin") {
    return <Outlet />;
  }

  // Check permission
  if (!allow.includes(role)) {
    return <Navigate to={homeFor(role)} replace />;
  }

  return <Outlet />;
}
