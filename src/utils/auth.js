export const HOME_BY_ROLE = {
  admin: "/dashboard",
  receptionist: "/receptionist",
  stylist: "/book/my-appointments",
  customer: "/book/my-appointments",
};

export function getToken() {
  try {
    return localStorage.getItem("salon_token") || localStorage.getItem("auth_token") || null;
  } catch {
    return null;
  }
}

export function getStoredUser() {
  try {
    const rawUser = localStorage.getItem("salon_user") || localStorage.getItem("auth_user");
    if (!rawUser) {
      return null;
    }

    const user = JSON.parse(rawUser);
    return user && typeof user === "object" ? user : null;
  } catch {
    return null;
  }
}

export function setAuth(token, user) {
  try {
    localStorage.setItem("auth_token", token);
    localStorage.setItem("auth_user", JSON.stringify(user));
    localStorage.setItem("salon_token", token);
    localStorage.setItem("salon_user", JSON.stringify(user));
  } catch {
    // Storage can be unavailable in private browsing or restricted contexts.
  }
}

export function clearAuth() {
  try {
    localStorage.removeItem("auth_token");
    localStorage.removeItem("auth_user");
    localStorage.removeItem("salon_token");
    localStorage.removeItem("salon_user");
  } catch {
    // Storage can be unavailable in private browsing or restricted contexts.
  }
}

export function homeFor(role) {
  return HOME_BY_ROLE[role] || "/login";
}
