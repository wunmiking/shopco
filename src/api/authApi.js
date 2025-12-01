// src/api/authApi.js
import axios from "./axios";

// adapt endpoints to your backend
export const refreshAccessToken = async () => {
  // backend should read refresh cookie and return new accessToken
  return axios.post("/auth/refresh");
};

export const loginApi = async (credentials) => {
  return axios.post("/auth/login", credentials);
};

export const logoutApi = async () => {
  return axios.post("/auth/logout");
};

export const getAuthenticatedUser = async () => {
  return axios.get("/auth/me");
};

export const forgotPasswordApi = async (email) => {
  return axios.post("/auth/forgot-password", email);
};