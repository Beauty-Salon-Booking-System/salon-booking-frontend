import { Navigate, Outlet } from "react-router-dom";
import { getStoredUser, getToken, homeFor } from "../utils/auth";

// UX guard only; the Laravel backend still enforces roles with 403 responses.
export default function RoleRoute({ allow = [] }) {
  const token = getToken();
  const user = getStoredUser();

  if (!token || !user) {
    return <Navigate to="/login" replace />;
  }

  if (!allow.includes(user.role)) {
    return <Navigate to={homeFor(user.role)} replace />;
  }

  return <Outlet />;
}
