/** Backend base URL, shared by the axios client (browser) and server-side fetches */
export const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL?.replace(/\/+$/, "") ||
  "http://localhost:3000/api/v1";
