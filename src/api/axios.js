// src/api/axios.js
import axios from 'axios';
import { refreshAccessToken } from './authApi';

const baseURL = import.meta.env.VITE_API_BASE || '';

const axiosInstance = axios.create({
  baseURL,
  headers: { 'Content-Type': 'application/json' },
  withCredentials: true, // if refresh uses httpOnly cookie
});

let isRefreshing = false;
let failedQueue = [];

const processQueue = (error, token = null) => {
  failedQueue.forEach(p => (error ? p.reject(error) : p.resolve(token)));
  failedQueue = [];
};

axiosInstance.interceptors.request.use((config) => {
  const token = localStorage.getItem('accessToken');
  if (token) config.headers['Authorization'] = `Bearer ${token}`;
  return config;
}, (error) => Promise.reject(error));

axiosInstance.interceptors.response.use(
  (res) => res,
  async (err) => {
    const original = err.config;
    if (!original || original._retry) return Promise.reject(err);

    // To avoid retrying non-401s and requests that already retried
    if (err.response && err.response.status === 401) {
      if (isRefreshing) {
        return new Promise((resolve, reject) => {
          failedQueue.push({ resolve, reject });
        }).then((token) => {
          original.headers['Authorization'] = 'Bearer ' + token;
          return axiosInstance(original);
        })
        .catch((e) => Promise.reject(e));
      }

      original._retry = true;
      isRefreshing = true;

      try {
        const refreshRes = await refreshAccessToken(); // wrapper calls /auth/refresh
        const newToken = refreshRes?.data?.data?.accessToken || refreshRes?.accessToken;
        if (!newToken) throw new Error("No token from refresh");
        localStorage.setItem("accessToken", newToken);
        axiosInstance.defaults.headers.common["Authorization"] = "Bearer " + newToken;
        processQueue(null, newToken);
        return axiosInstance(original);
      } catch (refreshErr) {
        processQueue(refreshErr, null);
        localStorage.removeItem('accessToken');
        return Promise.reject(refreshErr);
      } finally {
        isRefreshing = false;
      }
    }
    return Promise.reject(err);
  }
);

export default axiosInstance;
