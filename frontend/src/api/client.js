import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || "http://localhost:8000/api/v1",
  withCredentials: true,
  headers: {
    "Content-Type": "application/json",
  },
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    const serverData = error?.response?.data;
    const message =
      (typeof serverData?.message === "string" && serverData.message) ||
      serverData?.message?.message ||
      error.message ||
      "Something went wrong";
    return Promise.reject({
      status: error?.response?.status || 500,
      message,
      raw: serverData,
    });
  }
);

export default api;
