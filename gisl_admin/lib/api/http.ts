import axios, { type InternalAxiosRequestConfig } from "axios";
import {
  getCookie,
  setCookie,
  removeCookie,
  ADMIN_TOKEN_COOKIE,
  ADMIN_REFRESH_TOKEN_COOKIE,
} from "@/lib/utils/cookies";
import { ENDPOINTS } from "@/lib/api/endpoint";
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

    const original = error.config as RetriableConfig | undefined;
    const url = original?.url ?? "";
    const isAuthCall = url.includes(ENDPOINTS.AUTH.LOGIN) || url.includes(ENDPOINTS.AUTH.REFRESH);

    if (error.response?.status === 401 && original && !original._retried && !isAuthCall) {
      original._retried = true;
      return refreshAccessToken()
        .then((accessToken) => {
          original.headers.Authorization = `Bearer ${accessToken}`;
          return http(original);
        })
        .catch(() => {
          logoutToLogin();
          return Promise.reject(new Error("Your session has expired. Please log in again."));
        });
    }

    if (error.response?.status === 401 && !url.includes(ENDPOINTS.AUTH.LOGIN)) {
      logoutToLogin();
    }
    const raw = error.response?.data?.message || error.message || "An unexpected error occurred";
    const formatted = Array.isArray(raw) ? raw.join(", ") : raw;
    return Promise.reject(new Error(formatted));
  }
);

type RetriableConfig = InternalAxiosRequestConfig & { _retried?: boolean };

let refreshPromise: Promise<string> | null = null;

function refreshAccessToken(): Promise<string> {
  const refreshToken = getCookie(ADMIN_REFRESH_TOKEN_COOKIE);
  if (!refreshToken) return Promise.reject(new Error("No refresh token"));

  refreshPromise ??= axios
    .post(`${process.env.NEXT_PUBLIC_API_URL}${ENDPOINTS.AUTH.REFRESH}`, { refreshToken })
    .then((res) => {
      const tokens = res.data?.data ?? res.data;
      if (!tokens?.accessToken) throw new Error("Invalid refresh response");
      setCookie(ADMIN_TOKEN_COOKIE, tokens.accessToken);
      if (tokens.refreshToken) setCookie(ADMIN_REFRESH_TOKEN_COOKIE, tokens.refreshToken);
      return tokens.accessToken as string;
    })
    .finally(() => {
      refreshPromise = null;
    });
  return refreshPromise;
}

function logoutToLogin(): void {
  removeCookie(ADMIN_TOKEN_COOKIE);
  removeCookie(ADMIN_REFRESH_TOKEN_COOKIE);
  if (typeof window !== "undefined" && window.location.pathname !== "/login") {
    window.location.href = "/login";
  }
}

export default http;
