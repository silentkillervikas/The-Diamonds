// client/src/services/auth.js
// Authentication helper functions that talk to the backend API.

import api from "./api";

/**
 * Register a new user
 * @param {{ name: string, email: string, password: string }} payload
 * @returns {Promise<Object>} user object
 */
export const registerUser = async (payload) => {
  const res = await api.post("/auth/register", payload);
  return res.data.user;
};

/**
 * Login an existing user
 * @param {{ email: string, password: string }} credentials
 * @returns {Promise<Object>} user object
 */
export const loginUser = async (credentials) => {
  const res = await api.post("/auth/login", credentials);
  return res.data.user;
};

/**
 * Logout current user
 * @returns {Promise<void>}
 */
export const logoutUser = async () => {
  await api.post("/auth/logout");
};

/**
 * Fetch currently authenticated user (used on app load / refresh)
 * @returns {Promise<Object>} user object
 */
export const fetchCurrentUser = async () => {
  const res = await api.get("/auth/me");
  return res.data.user;
};
