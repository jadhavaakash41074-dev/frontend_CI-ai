import axios from "axios";

const API = axios.create({
  baseURL: "http://54.252.214.30:8080", // backend URL
});

// attach token automatically
API.interceptors.request.use((req) => {
  const token = localStorage.getItem("token");

  if (token) {
    req.headers.Authorization = `Bearer ${token}`;
  }

  return req;
});

export default API;