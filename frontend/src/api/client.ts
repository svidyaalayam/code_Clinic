// client.ts
import axios from "axios";

const API_URL = import.meta.env.VITE_API_URL ?? ""; // your API base URL

const client = axios.create({
  baseURL: API_URL,
});

// Interceptor to attach JWT
client.interceptors.request.use((config) => {
  const token = localStorage.getItem("access_token");
  console.log("Access token:", token);
  if (token) {
    // ensure headers object exists
    if (!config.headers) {
      new axios.AxiosHeaders();
    }

    // Axios 1.x: headers is AxiosRequestHeaders type, assign like this
    (config.headers as Record<string, string>)["Authorization"] = `Bearer ${token}`;
  }

  return config;
});

// ----------------------------
// RESPONSE INTERCEPTOR
// ----------------------------
client.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;

    // access token expired
    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;

      try {
        const refreshToken = localStorage.getItem("refresh_token");

        const response = await axios.post(
          `${API_URL}/auth/token/refresh/`,
          {
            refresh: refreshToken,
          }
        );

        const newAccessToken = response.data.access;

        // save new token
        localStorage.setItem("access_token", newAccessToken);

        // update header
        originalRequest.headers.Authorization = `Bearer ${newAccessToken}`;

        // retry original request
        return client(originalRequest);

      } catch (refreshError) {

        // refresh token expired -> logout
        localStorage.removeItem("access_token");
        localStorage.removeItem("refresh_token");
        localStorage.removeItem("role");

        window.location.href = "/";

        return Promise.reject(refreshError);
      }
    }
    
    return Promise.reject(error);
  }
);

export default client;