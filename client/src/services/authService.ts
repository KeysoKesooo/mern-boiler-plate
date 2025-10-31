import api from "../api/axios";

export const registerUser = async (name: string, email: string, password: string) => {
  const { data } = await api.post("/auth/register", { name, email, password });
  return data;
};

export const loginUser = async (email: string, password: string) => {
  const { data } = await api.post("/auth/login", { email, password });
  return data;
};

export const logoutUser = async () => {
  const { data } = await api.post("/auth/logout");
  return data;
};

export const refreshAccessToken = async () => {
  const { data } = await api.post("/auth/refresh");
  return data;
};
