import { API_BASE_URL } from "./config";

/** Error thrown by server-side API calls; `status` lets pages map 404 → notFound() */
export class ApiError extends Error {
  constructor(
    message: string,
    public readonly status: number,
  ) {
    super(message);
    this.name = "ApiError";
  }
}

interface ApiEnvelope<T> {
  status: boolean;
  data: T;
  message: string;
}

/**
 * GET from the backend in Server Components. Uncached on purpose (prices and
 * availability change from the admin panel), so callers render it inside <Suspense>.
 */
export async function serverGet<T>(path: string): Promise<T> {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    headers: { Accept: "application/json" },
  });
  const body = (await response.json().catch(() => null)) as ApiEnvelope<T> | null;

  if (!response.ok || !body?.status) {
    throw new ApiError(body?.message ?? `Request failed (${response.status})`, response.status);
  }
  return body.data;
}
