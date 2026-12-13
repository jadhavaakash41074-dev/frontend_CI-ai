
import axios from "axios";

const API = axios.create({
  baseURL: "http://ec2-54-252-214-30.ap-southeast-2.compute.amazonaws.com/api",
});

// Attach token automatically
API.interceptors.request.use((req) => {
  const token = localStorage.getItem("token");

  if (token) {
    req.headers.Authorization = `Bearer ${token}`;
  }

  return req;
});

export default API;
