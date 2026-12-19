import api, { API_BASE_URL } from "./api";

export const authApi = {
  login(credentials) {
    return api.post("/auth/login", {
      email: credentials.email.trim(),
      password: credentials.password,
    });
  },

  register(payload) {
  return api.post("/auth/register", {
    name: payload.name.trim(),
    full_name: payload.name.trim(), // ប្រើបើ backend រំពឹង full_name
    email: payload.email.trim(),
    phone: payload.phone.trim(),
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
    return `${API_BASE_URL}/auth/${provider}/redirect`;
  },
};