import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  withCredentials: true, // ✅ allows cookies (for access + refresh tokens)
});

export default api;
