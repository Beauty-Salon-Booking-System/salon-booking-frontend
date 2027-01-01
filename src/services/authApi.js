import api, { API_BASE_URL } from "./api";

export const authApi = {
  login(credentials) {
    return api.post("/auth/login", {
      email: (credentials.email ?? "").trim(),
      password: credentials.password,
    });
  },

  register(payload) {
    const cleanName = (payload.name ?? payload.full_name ?? "").trim();
    return api.post("/auth/register", {
      name: cleanName,
      full_name: cleanName,
      email: (payload.email ?? "").trim(),
      phone: (payload.phone ?? "").trim(),
      password: payload.password,
      password_confirmation: payload.password_confirmation,
    });
  },

  me() {
    return api.get("/auth/me");
  },

  logout() {
    return api.post("/auth/logout");
  },

  getSocialRedirectUrl(provider) {
    const cleanProvider = String(provider || "").replace(/^\/+|\/+$/g, "");
    return `${API_BASE_URL}/auth/${cleanProvider}/redirect`;
  },
};