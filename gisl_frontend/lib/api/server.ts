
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

export async function serverGet<T>(path: string): Promise<T> {
  const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}${path}`, {
    headers: { Accept: "application/json" },
  });
  const body = (await response.json().catch(() => null)) as ApiEnvelope<T> | null;

  if (!response.ok || !body?.status) {
    throw new ApiError(body?.message ?? `Request failed (${response.status})`, response.status);
  }
  return body.data;
}
