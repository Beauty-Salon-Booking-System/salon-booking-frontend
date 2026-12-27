
import { Navigate, Outlet, useLocation } from "react-router-dom";

import {
  getStoredUser,
  getToken,
  homeFor,
} from "../utils/auth";

export default function RoleRoute({ allow = [] }) {
  const location = useLocation();

  const token = getToken();
  const user = getStoredUser();

  // Check login
  if (!token || !user) {
    return (
      <Navigate
        to="/login"
        replace
        state={{ from: location }}
      />
    );
  }

  // Get user role
  const rawRole =
    user.role ??
    user.user_role ??
    user.role_name ??
    "";

  const userRole = String(
    typeof rawRole === "object"
      ? rawRole.name ?? rawRole.slug ?? ""
      : rawRole
  ).trim().toLowerCase();

  // Check role
  if (!userRole) {
    return <Navigate to="/login" replace />;
  }

  // Admin has full access
  if (userRole === "admin") {
    return <Outlet />;
  }

  // Check permission
  if (!allow.includes(userRole)) {
    return <Navigate to={homeFor(userRole)} replace />;
  }

  return <Outlet />;
}
