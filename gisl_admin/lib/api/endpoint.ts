export const ENDPOINTS = {
  AUTH: {
    LOGIN: "/auth/login",
    REFRESH: "/auth/refresh",
    PASSWORD: "/auth/password",
    ME: "/auth/me",
  },
  CONTACT: {
    BASE: "/contact",
    DETAIL: (id: number | string) => `/contact/${id}`,
    STATUS: (id: number | string) => `/contact/${id}/status`,
  },
  FAQS: {
    BASE: "/faqs",
    DETAIL: (id: number | string) => `/faqs/${id}`,
  },
  COUNTRIES: {
    BASE: "/countries",
    DETAIL: (code: string) => `/countries/${code}`,
  },
  ADMIN_BACKUP: {
    BASE: "/admin/backup",
    STATUS: "/admin/backup/status",
  },
} as const;

export default ENDPOINTS;
