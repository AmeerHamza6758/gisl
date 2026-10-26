"use client";

import { useState, useCallback, useEffect } from "react";
import http from "@/lib/api/http";
import { ENDPOINTS } from "@/lib/api/endpoint";
import {
  setCookie,
  removeCookie,
  getCookie,
  ADMIN_TOKEN_COOKIE,
  ADMIN_REFRESH_TOKEN_COOKIE,
} from "@/lib/utils/cookies";
import { toaster } from "@/lib/utils/toaster";

export interface AdminUser {
  id: number;
  email: string;
  name: string;
  role?: string;
  isActive?: boolean;
  isSuperAdmin: boolean;
}

export interface LoginDto {
  email: string;
  password: string;
}

interface LoginPayload {
  user: {
    id: number;
    email: string;
    name: string;
    role: string;
    isActive: boolean;
  };
  accessToken: string;
  refreshToken: string;
}

export function useAuth() {
  const [user, setUser] = useState<AdminUser | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);

  const fetchProfile = useCallback(async () => {
    const token = getCookie(ADMIN_TOKEN_COOKIE);
    if (!token) {
      setUser(null);
      setIsAuthenticated(false);
      setIsLoading(false);
      return;
    }

    try {
      const res = await http.get<AdminUser>(ENDPOINTS.AUTH.ME);
      if (res.data?.id) {
        setUser({
          ...res.data,
          isSuperAdmin: res.data.role === "SUPER_ADMIN",
        });
        setIsAuthenticated(true);
      }
    } catch {
      setUser(null);
      setIsAuthenticated(false);
      removeCookie(ADMIN_TOKEN_COOKIE);
      removeCookie(ADMIN_REFRESH_TOKEN_COOKIE);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchProfile();
  }, [fetchProfile]);

  const login = async (dto: LoginDto) => {
    setIsLoading(true);
    try {
      const res = await http.post<LoginPayload>(ENDPOINTS.AUTH.LOGIN, dto, {
        showLoader: true,
        loaderText: "Signing in...",
      });

      setCookie(ADMIN_TOKEN_COOKIE, res.data.accessToken);
      setCookie(ADMIN_REFRESH_TOKEN_COOKIE, res.data.refreshToken);

      setUser({
        ...res.data.user,
        isSuperAdmin: res.data.user?.role === "SUPER_ADMIN",
      });
      setIsAuthenticated(true);
      toaster.success("Logged in successfully");
      return res.data;
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : "Login failed";
      toaster.error(msg);
      throw err;
    } finally {
      setIsLoading(false);
    }
  };

  const logout = () => {
    removeCookie(ADMIN_TOKEN_COOKIE);
    removeCookie(ADMIN_REFRESH_TOKEN_COOKIE);
    setUser(null);
    setIsAuthenticated(false);
    toaster.info("Logged out successfully");
    if (typeof window !== "undefined") {
      window.location.href = "/login";
    }
  };

  return {
    user,
    isAuthenticated,
    isLoading,
    login,
    logout,
    refetchProfile: fetchProfile,
  };
}

export default useAuth;
