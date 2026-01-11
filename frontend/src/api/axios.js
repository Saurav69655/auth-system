import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:3000/auth",
  withCredentials: true
});

let refreshing = false;

api.interceptors.response.use(
  res => res,
  async (err) => {
    const original = err.config;

    if (err.response?.status === 401 && !refreshing) {
      refreshing = true;
      try {
        await api.post("/refresh");
        refreshing = false;
        return api(original);
      } catch {
        refreshing = false;
        return Promise.reject(err);
      }
    }
    return Promise.reject(err);
  }
);

export default api;
