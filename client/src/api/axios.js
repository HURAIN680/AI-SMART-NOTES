import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:3000/api",
});

api.interceptors.request.use((config) => {
  // ngrok's free tier answers browser GET requests with an HTML warning page unless this
  // header is present (it never reaches the server otherwise). Harmless on other hosts.
  config.headers["ngrok-skip-browser-warning"] = "true";
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default api;
