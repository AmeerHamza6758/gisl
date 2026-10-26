import axios from "axios";
import { getCookie, removeCookie, ADMIN_TOKEN_COOKIE, ADMIN_REFRESH_TOKEN_COOKIE } from "@/lib/utils/cookies";
import { loader } from "@/lib/utils/loader";

declare module "axios" {
  export interface AxiosRequestConfig {
    showLoader?: boolean;
    loaderText?: string;
    loaderDelay?: number;
  }
}

const http = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL,
  timeout: 30000,
  withCredentials: true,
  headers: {
    "Content-Type": "application/json",
    Accept: "application/json",
  },
});

http.interceptors.request.use((config) => {
  if (typeof window !== "undefined" && config.showLoader) {
    loader.show({
      delay: config.loaderDelay ?? 300,
      text: config.loaderText ?? "Loading...",
    });
  }

  const token = getCookie(ADMIN_TOKEN_COOKIE);
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

http.interceptors.response.use(
  (response) => {
    if (typeof window !== "undefined" && response.config.showLoader) {
      loader.hide();
    }

    if (
      response.data &&
      typeof response.data === "object" &&
      "status" in response.data &&
      "data" in response.data &&
      response.data.data !== undefined
    ) {
      response.data = response.data.data;
    }
    return response;
  },
  (error) => {
    if (typeof window !== "undefined" && error.config?.showLoader) {
      loader.hide();
    }

    if (error.response?.status === 401) {
      removeCookie(ADMIN_TOKEN_COOKIE);
      removeCookie(ADMIN_REFRESH_TOKEN_COOKIE);
      if (typeof window !== "undefined" && window.location.pathname !== "/login") {
        window.location.href = "/login";
      }
    }
    const raw = error.response?.data?.message || error.message || "An unexpected error occurred";
    const formatted = Array.isArray(raw) ? raw.join(", ") : raw;
    return Promise.reject(new Error(formatted));
  }
);

export default http;
