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
  ADMIN_PACKAGES: {
    BASE: "/admin/packages",
    DETAIL: (id: number | string) => `/admin/packages/${id}`,
  },
  ADMIN_APPLICATIONS: {
    BASE: "/admin/applications",
    EXPORT: "/admin/applications/export",
    DETAIL: (id: number | string) => `/admin/applications/${id}`,
    STATUS: (id: number | string) => `/admin/applications/${id}/status`,
    CV: (id: number | string) => `/admin/applications/${id}/cv`,
  },
} as const;

export default ENDPOINTS;
