// import axios from "axios";

// // 🌐 Base URL (use your backend server URL)
// const API = axios.create({
//   baseURL: "http://localhost:5000/api", // replace with your backend URL
// });

// // 🧩 Interceptor for token (optional, if using auth)
// API.interceptors.request.use((req) => {
//   const token = localStorage.getItem("token");
//   if (token) req.headers.Authorization = `Bearer ${token}`;
//   return req;
// });

// // -------------------------
// // 👤 Profile Settings
// // -------------------------
// export const getUserProfile = (userId) => API.get(`/profile/${userId}`);
// export const updateUserProfile = (userId, data) =>
//   API.put(`/profile/${userId}`, data);

// // -------------------------
// // 🔒 Security Settings
// // -------------------------
// export const updateSecuritySettings = (userId, data) =>
//   API.put(`/security/${userId}`, data);

// export const changePassword = (userId, data) =>
//   API.put(`/change-password/${userId}`, data);

// export const setPasscode = (userId, data) =>
//   API.post(`/passcode/${userId}`, data);

// // -------------------------
// // 🔔 Notification Settings
// // -------------------------
// export const getNotifications = (userId) =>
//   API.get(`/notifications/${userId}`);

// export const updateNotifications = (userId, data) =>
//   API.put(`/notifications/${userId}`, data);

// // -------------------------
// // 🌟 Rate Our App
// // -------------------------
// export const submitFeedback = (data) => API.post("/feedback", data);

// // -------------------------
// // ⚙️ Help / Account Management
// // -------------------------
// export const deleteAccount = (userId) => API.delete(`/account/${userId}`);
// export const getHelpArticles = () => API.get("/help");

// // -------------------------
// // 🧾 Example usage
// // -------------------------
// // import { getUserProfile, submitFeedback } from "../api/api";
// // const profile = await getUserProfile(1);
// // const response = await submitFeedback({ rating: 5, feedback: "Great app!" });

// src/api/api.js
import axios from "axios";

// 🌐 Base URL (use your backend server URL)
// ❗️ EXPORT this so other files can use it (like Streak.jsx)
export const api = axios.create({
  baseURL: "http://localhost:5000/api", // replace with your backend URL
});

// 🧩 Interceptor for token (optional, if using auth)
api.interceptors.request.use((req) => {
  const token = localStorage.getItem("token");
  if (token) req.headers.Authorization = `Bearer ${token}`;
  return req;
});

// -------------------------
// 🔑 Auth
// -------------------------
// ✨ NEW - for your Login.jsx page
export const loginUser = (credentials) => api.post('/auth/login', credentials);
// ✨ NEW - you will need this for your registration page
export const registerUser = (credentials) => api.post('/auth/register', credentials);

// -------------------------
// 👤 Profile Settings
// -------------------------
export const getUserProfile = (userId) => api.get(`/profile/${userId}`);
export const updateUserProfile = (userId, data) =>
  api.put(`/profile/${userId}`, data);

// -------------------------
// 🔒 Security Settings
// -------------------------
export const updateSecuritySettings = (userId, data) =>
  api.put(`/security/${userId}`, data);

export const changePassword = (userId, data) =>
  api.put(`/change-password/${userId}`, data);

export const setPasscodee = (userId, data) =>
  api.post(`/passcode/${userId}`, data);

// -------------------------
// 🔔 Notification Settings
// -------------------------
export const getNotifications = (userId) =>
  api.get(`/notifications/${userId}`);

export const updateNotifications = (userId, data) =>
  api.put(`/notifications/${userId}`, data);

// -------------------------
// 🌟 Rate Our App
// -------------------------
export const submitFeedback = (data) => api.post("/feedback", data);

// -------------------------
// ⚙️ Help / Account Management
// -------------------------
export const deleteAccount = (userId) => api.delete(`/account/${userId}`);
export const getHelpArticles = () => api.get("/help");