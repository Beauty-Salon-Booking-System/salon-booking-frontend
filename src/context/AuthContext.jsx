import { createContext, useContext, useEffect, useState } from "react";
import { authApi } from "../services/authApi";
import { homeFor, setAuth as persistAuth } from "../utils/auth";

const AuthContext = createContext(null);

function extractAuthPayload(response) {
  const payload = response?.data ?? response ?? {};
  const token = payload?.token ?? payload?.access_token ?? null;
  const user = payload?.user ?? null;
  return { token, user };
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try {
      const saved = localStorage.getItem("salon_user");
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });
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

    authApi
      .me()
      .then((res) => {
        const currentUser = res?.data?.user ?? res?.data ?? res?.user ?? null;
        if (currentUser) {
          setUser(currentUser);
          localStorage.setItem("salon_user", JSON.stringify(currentUser));
        }
      })
      .catch(() => {
        clearSession();
      })
      .finally(() => {
        setLoading(false);
      });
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

    return { token, user: loggedInUser, redirectTo: homeFor(loggedInUser?.role) };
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

    return { token, user: registeredUser, redirectTo: homeFor(registeredUser?.role) };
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

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        isAuthenticated: Boolean(user || localStorage.getItem("salon_token")),
        login,
        register,
        logout,
        startSocialLogin,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error("useAuth must be used inside an AuthProvider");
  }
  return ctx;
};