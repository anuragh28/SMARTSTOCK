export type AuthUser = {
  id: number
  fullName: string | null
  email: string
  companyName: string
  role: string
  status: string
}

export type AuthResponse = {
  token: string
  tokenType: string
  expiresInSeconds: number
  user: AuthUser
}

export type RegisterInput = {
  companyName: string
  email: string
  password: string
  confirmPassword: string
}

const API_BASE = (
  (import.meta.env.VITE_API_URL as string | undefined) ?? 'http://localhost:8080'
).replace(/\/$/, '')

export class ApiError extends Error {
  status: number
  fieldErrors?: Record<string, string>

  constructor(status: number, message: string, fieldErrors?: Record<string, string>) {
    super(message)
    this.name = 'ApiError'
    this.status = status
    this.fieldErrors = fieldErrors
  }
}

type RequestOptions = {
  method?: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE'
  body?: unknown
  token?: string | null
}

async function request<T>(path: string, options: RequestOptions = {}): Promise<T> {
  const headers: Record<string, string> = {}

  if (options.body !== undefined) {
    headers['Content-Type'] = 'application/json'
  }
  if (options.token) {
    headers.Authorization = `Bearer ${options.token}`
  }

  const response = await fetch(`${API_BASE}${path}`, {
    method: options.method ?? 'GET',
    headers,
    body: options.body !== undefined ? JSON.stringify(options.body) : undefined,
  })

  const text = await response.text()
  let data: unknown = null

  if (text) {
    try {
      data = JSON.parse(text)
    } catch {
      data = null
    }
  }

  if (!response.ok) {
    const payload = data as { message?: string; fieldErrors?: Record<string, string> } | null
    throw new ApiError(
      response.status,
      payload?.message ?? `Request failed with status ${response.status}`,
      payload?.fieldErrors,
    )
  }

  return data as T
}

export const authApi = {
  login: (email: string, password: string, rememberMe: boolean) =>
    request<AuthResponse>('/api/auth/login', {
      method: 'POST',
      body: { email, password, rememberMe },
    }),

  register: (input: RegisterInput) =>
    request<AuthResponse>('/api/auth/register', {
      method: 'POST',
      body: input,
    }),

  me: (token: string) => request<AuthUser>('/api/auth/me', { token }),
}
