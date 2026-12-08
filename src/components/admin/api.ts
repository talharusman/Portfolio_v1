/** Small client for the content backend (backend/). Used only by the admin panel. */

export const BACKEND_URL = process.env.NEXT_PUBLIC_BACKEND_URL ?? "";

export type Issue = { path: string; message: string };

export class ApiError extends Error {
  constructor(
    message: string,
    public status: number,
    public issues: Issue[] = [],
  ) {
    super(message);
  }
}

const TOKEN_KEY = "portfolio-admin-token";

export const session = {
  get: () => (typeof window === "undefined" ? null : sessionStorage.getItem(TOKEN_KEY)),
  set: (token: string) => sessionStorage.setItem(TOKEN_KEY, token),
  clear: () => sessionStorage.removeItem(TOKEN_KEY),
};

export async function api<T>(path: string, init: { method?: string; body?: unknown } = {}): Promise<T> {
  const token = session.get();
  let res: Response;
  try {
    res = await fetch(`${BACKEND_URL}/api${path}`, {
      method: init.method ?? "GET",
      headers: {
        "content-type": "application/json",
        ...(token ? { authorization: `Bearer ${token}` } : {}),
      },
      body: init.body === undefined ? undefined : JSON.stringify(init.body),
    });
  } catch {
    throw new ApiError(`Can't reach the backend at ${BACKEND_URL || "(NEXT_PUBLIC_BACKEND_URL not set)"}. Is it running?`, 0);
  }
  const json = await res.json().catch(() => ({}));
  if (!res.ok) throw new ApiError(json.error ?? `Request failed (${res.status})`, res.status, json.issues ?? []);
  return json as T;
}
