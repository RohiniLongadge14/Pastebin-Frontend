import axios from "axios";

const api = axios.create({
  baseURL: process.env.REACT_APP_API_BASE_URL + "/api",
  headers: {
    "Content-Type": "application/json",
  },
});

api.interceptors.request.use((config) => {
  if (process.env.REACT_APP_TEST_MODE === "1") {
    config.headers["x-test-now-ms"] = Date.now();
  }
  return config;
});

export default api;
