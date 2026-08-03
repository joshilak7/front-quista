export const ADMIN_AUTH_KEY = "adminLoggedIn";
export const USER_AUTH_KEY = "userLoggedIn";

export const setAdminLoggedIn = (value) => {
  localStorage.setItem(ADMIN_AUTH_KEY, value ? "true" : "false");
};

export const setUserLoggedIn = (value) => {
  localStorage.setItem(USER_AUTH_KEY, value ? "true" : "false");
};

export const isAdminLoggedIn = () => {
  return localStorage.getItem(ADMIN_AUTH_KEY) === "true";
};

export const isUserLoggedIn = () => {
  return localStorage.getItem(USER_AUTH_KEY) === "true";
};

export const clearAuth = () => {
  localStorage.removeItem(ADMIN_AUTH_KEY);
  localStorage.removeItem(USER_AUTH_KEY);
};
