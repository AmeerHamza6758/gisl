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
  ADMIN_FAQS: {
    BASE: "/admin/faqs",
  },
  COUNTRIES: {
    BASE: "/countries",
    DETAIL: (code: string) => `/countries/${code}`,
  },
  ADMIN_BACKUP: {
    BASE: "/admin/backup",
    STATUS: "/admin/backup/status",
    DETAIL: (id: number | string) => `/admin/backup/${id}`,
    TOGGLE_STATUS: (id: number | string) => `/admin/backup/${id}/status`,
  },
  ADMIN_EVENTS: {
    BASE: "/admin/events",
    DETAIL: (id: number | string) => `/admin/events/${id}`,
  },
  EVENTS: {
    BASE: "/events",
    FEATURED: "/events/featured",
    DETAIL: (slug: string) => `/events/${slug}`,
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
    DOCUMENT: (id: number | string, document: string) => `/admin/applications/${id}/${document}`,
    REFUND: (id: number | string) => `/admin/applications/${id}/refund`,
    SYNC_STRIPE: (id: number | string) => `/admin/applications/${id}/sync-stripe`,
  },
  ADMIN_UPLOAD: "/admin/upload",
} as const;

export default ENDPOINTS;
