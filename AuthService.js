// AuthService.js
import axios from "axios";

const API_URL = "http://localhost:8080/auth/login";

export const login = async (username, password) => {
  const res = await axios.post(API_URL, { username, password });
  localStorage.setItem("token", res.data.token);
  localStorage.setItem("username", username);
  return res.data;
};

export const logout = () => {
  localStorage.removeItem("token");
  localStorage.removeItem("username");
};
