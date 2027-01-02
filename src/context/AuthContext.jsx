import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { authApi } from "../services/authApi";
import { homeFor, setAuth as persistAuth } from "../utils/auth";

const AuthContext = createContext(null);

export const ROLES = Object.freeze({
  ADMIN: "admin",
  RECEPTIONIST: "receptionist",
  STYLIST: "stylist",
  CUSTOMER: "customer",
});

const ADMIN_ROLES = new Set([
  "admin",
  "super_admin",
  "super admin",
  "add admin",
  "add_admin",
]);

function extractRole(user) {
  if (!user) return "";
  if (typeof user.role === "string") return user.role;
  if (typeof user.role === "object" && user.role !== null) {
    return user.role.name ?? user.role.role_name ?? "";
  }
  if (Array.isArray(user.roles) && user.roles.length > 0) {
    const first = user.roles[0];
    return typeof first === "string"
      ? first
      : first?.name ?? first?.role_name ?? "";
  }
  return user.user_role ?? user.role_name ?? "";
}

function normalizeRoleName(rawRole) {
  const cleaned = String(rawRole ?? "")
    .trim()
    .toLowerCase()
    .replace(/[\s-]+/g, "_");

  if (ADMIN_ROLES.has(String(rawRole ?? "").trim().toLowerCase())) {
    return ROLES.ADMIN;
  }
  if (cleaned === "receptionist") return ROLES.RECEPTIONIST;
  if (cleaned === "stylist") return ROLES.STYLIST;
  if (cleaned === "customer") return ROLES.CUSTOMER;
  return cleaned;
}

function extractAuthPayload(response) {
  const payload = response?.data ?? response ?? {};
  const token = payload?.token ?? payload?.access_token ?? null;
  const user = payload?.user ?? null;
  return { token, user };
}

function readStoredUser() {
  try {
    const saved = localStorage.getItem("salon_user");
    return saved ? JSON.parse(saved) : null;
  } catch {
    return null;
  }
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(readStoredUser);
  const [loading, setLoading] = useState(true);

  const clearSession = () => {
    localStorage.removeItem("salon_token");
    localStorage.removeItem("salon_user");
    setUser(null);
  };

  useEffect(() => {
    const token = localStorage.getItem("salon_token");
    if (!token) {
      setLoading(false);
      return;
    }

    let cancelled = false;

    authApi
      .me()
      .then((res) => {
        if (cancelled) return;
        const currentUser = res?.data?.user ?? res?.data ?? res?.user ?? null;
        if (currentUser) {
          setUser(currentUser);
          localStorage.setItem("salon_user", JSON.stringify(currentUser));
        }
      })
      .catch((err) => {
        if (cancelled) return;
        const status = err?.status ?? err?.response?.status ?? null;
        if (status === 401) {
          clearSession();
        }
      })
      .finally(() => {
        if (!cancelled) {
          setLoading(false);
        }
      });

    return () => {
      cancelled = true;
    };
  }, []);

  const login = async (credentials) => {
    const res = await authApi.login(credentials);
    const { token, user: loggedInUser } = extractAuthPayload(res);

    if (!token) {
      throw new Error("Login succeeded, but no token was returned by the server.");
    }

    persistAuth(token, loggedInUser);
    localStorage.setItem("salon_token", token);

    if (loggedInUser) {
      localStorage.setItem("salon_user", JSON.stringify(loggedInUser));
      setUser(loggedInUser);
    }

    const roleName = normalizeRoleName(extractRole(loggedInUser));
    return { token, user: loggedInUser, redirectTo: homeFor(roleName) };
  };

  const register = async (formData) => {
    const res = await authApi.register(formData);
    const { token, user: registeredUser } = extractAuthPayload(res);

    if (token) {
      persistAuth(token, registeredUser);
      localStorage.setItem("salon_token", token);
    }

    if (registeredUser) {
      localStorage.setItem("salon_user", JSON.stringify(registeredUser));
      setUser(registeredUser);
    }

    const roleName = normalizeRoleName(extractRole(registeredUser));
    return { token, user: registeredUser, redirectTo: homeFor(roleName) };
  };

  const logout = async () => {
    try {
      await authApi.logout();
    } finally {
      clearSession();
    }
  };

  const startSocialLogin = async (provider) => {
    const res = await fetch(authApi.getSocialRedirectUrl(provider), {
      headers: { Accept: "application/json" },
    });
    const data = await res.json().catch(() => ({}));

    if (!res.ok || !data?.url) {
      throw new Error(data?.message || `Unable to start ${provider} sign in.`);
    }

    window.location.href = data.url;
  };

  const role = useMemo(
    () => normalizeRoleName(extractRole(user)),
    [user]
  );

  const permissions = useMemo(
    () => ({
      isAdmin: role === ROLES.ADMIN,
      isReceptionist: role === ROLES.RECEPTIONIST,
      isStylist: role === ROLES.STYLIST,
      isCustomer: role === ROLES.CUSTOMER,
      canManageServices: role === ROLES.ADMIN,
    }),
    [role]
  );

  const value = useMemo(
    () => ({
      user,
      role,
      ...permissions,
      loading,
      isAuthenticated: Boolean(user || localStorage.getItem("salon_token")),
      login,
      register,
      logout,
      startSocialLogin,
    }),
    [user, role, permissions, loading]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error("useAuth must be used inside an AuthProvider");
  }
  return ctx;
}