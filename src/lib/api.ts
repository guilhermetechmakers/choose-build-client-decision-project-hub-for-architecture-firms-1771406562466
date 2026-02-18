const API_BASE = import.meta.env.VITE_API_URL ?? '/api'

export type ApiError = {
  message: string
  code?: string
  status?: number
}

async function getAuthHeaders(): Promise<HeadersInit> {
  const token = localStorage.getItem('access_token')
  const headers: HeadersInit = {
    'Content-Type': 'application/json',
  }
  if (token) {
    (headers as Record<string, string>)['Authorization'] = `Bearer ${token}`
  }
  return headers
}

async function handleResponse<T>(res: Response): Promise<T> {
  if (!res.ok) {
    let body: { message?: string; code?: string } = {}
    try {
      body = await res.json()
    } catch {
      body = { message: res.statusText }
    }
    const err: ApiError = {
      message: body.message ?? 'Request failed',
      code: body.code,
      status: res.status,
    }
    throw err
  }
  const text = await res.text()
  if (!text) return undefined as T
  return JSON.parse(text) as T
}

export const api = {
  async get<T>(path: string, options?: RequestInit): Promise<T> {
    const res = await fetch(`${API_BASE}${path}`, {
      ...options,
      method: 'GET',
      headers: { ...(await getAuthHeaders()), ...options?.headers } as HeadersInit,
    })
    return handleResponse<T>(res)
  },

  async post<T>(path: string, body?: unknown, options?: RequestInit): Promise<T> {
    const res = await fetch(`${API_BASE}${path}`, {
      ...options,
      method: 'POST',
      headers: { ...(await getAuthHeaders()), ...options?.headers } as HeadersInit,
      body: body !== undefined ? JSON.stringify(body) : undefined,
    })
    return handleResponse<T>(res)
  },

  async put<T>(path: string, body?: unknown, options?: RequestInit): Promise<T> {
    const res = await fetch(`${API_BASE}${path}`, {
      ...options,
      method: 'PUT',
      headers: { ...(await getAuthHeaders()), ...options?.headers } as HeadersInit,
      body: body !== undefined ? JSON.stringify(body) : undefined,
    })
    return handleResponse<T>(res)
  },

  async patch<T>(path: string, body?: unknown, options?: RequestInit): Promise<T> {
    const res = await fetch(`${API_BASE}${path}`, {
      ...options,
      method: 'PATCH',
      headers: { ...(await getAuthHeaders()), ...options?.headers } as HeadersInit,
      body: body !== undefined ? JSON.stringify(body) : undefined,
    })
    return handleResponse<T>(res)
  },

  async delete<T>(path: string, options?: RequestInit): Promise<T> {
    const res = await fetch(`${API_BASE}${path}`, {
      ...options,
      method: 'DELETE',
      headers: { ...(await getAuthHeaders()), ...options?.headers } as HeadersInit,
    })
    return handleResponse<T>(res)
  },
}
