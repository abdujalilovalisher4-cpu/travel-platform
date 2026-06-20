import type {
  ApiResponse,
  SearchResult,
  ModuleInfo,
  LoginResponse,
  ConfirmTripResponse,
  CancelTripResponse,
  Trip,
} from '@/types';

const API_BASE = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000';

let _token: string | null = null;

export function setApiToken(token: string | null) {
  _token = token;
}

export function getApiToken(): string | null {
  if (typeof window !== 'undefined') {
    return _token || localStorage.getItem('travelbee_token');
  }
  return null;
}

function authHeaders(): Record<string, string> {
  const token = getApiToken();
  if (token) {
    return { Authorization: `Bearer ${token}` };
  }
  return {};
}

async function request<T>(path: string, options?: RequestInit): Promise<ApiResponse<T>> {
  const url = `${API_BASE}${path}`;
  try {
    const res = await fetch(url, {
      ...options,
      headers: {
        'Content-Type': 'application/json',
        ...authHeaders(),
        ...options?.headers,
      },
    });
    const json: ApiResponse<T> = await res.json();
    if (!res.ok) {
      throw new Error(json?.error?.message || `HTTP ${res.status}`);
    }
    return json;
  } catch (err) {
    if (err instanceof Error) {
      throw err;
    }
    throw new Error('Network error');
  }
}

export const api = {
  health: () => request<{ status: string }>('/health'),

  search: (params?: { from?: string; to?: string; query?: string; origin?: string; destination?: string }) => {
    const searchParams = new URLSearchParams();
    if (params?.from) searchParams.set('from', params.from);
    if (params?.to) searchParams.set('to', params.to);
    if (params?.query) searchParams.set('query', params.query);
    if (params?.origin) searchParams.set('origin', params.origin);
    if (params?.destination) searchParams.set('destination', params.destination);
    const qs = searchParams.toString();
    return request<SearchResult[]>(`/v1/search${qs ? `?${qs}` : ''}`);
  },

  modules: () => request<ModuleInfo[]>('/v1/modules'),

  moduleById: (id: string) => request<ModuleInfo>(`/v1/modules/${id}`),

  register: (email: string, password: string, name: string) =>
    request<LoginResponse>('/v1/auth/register', {
      method: 'POST',
      body: JSON.stringify({ email, password, name }),
    }),

  login: (email: string, password: string) =>
    request<LoginResponse>('/v1/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    }),

  logout: () =>
    request<{ message: string }>('/v1/auth/logout', {
      method: 'POST',
    }),

  createTrip: () =>
    request<{ id: string; status: string }>('/v1/trips/create', {
      method: 'POST',
      body: '{}',
    }),

  addTripItem: (tripId: string, moduleId: string, details: Record<string, unknown>) =>
    request<{ tripItemId: string }>(`/v1/trips/${tripId}/items`, {
      method: 'POST',
      body: JSON.stringify({ moduleId, details }),
    }),

  confirmTrip: (tripId: string, idempotencyKey: string) =>
    request<ConfirmTripResponse>(`/v1/trips/${tripId}/confirm`, {
      method: 'POST',
      headers: { 'Idempotency-Key': idempotencyKey },
      body: '{}',
    }),

  getTrip: (tripId: string) =>
    request<Trip>(`/v1/trips/${tripId}`),

  getTrips: (params?: { limit?: number; offset?: number; status?: string }) => {
    const searchParams = new URLSearchParams();
    if (params?.limit) searchParams.set('limit', String(params.limit));
    if (params?.offset) searchParams.set('offset', String(params.offset));
    if (params?.status) searchParams.set('status', params.status);
    const qs = searchParams.toString();
    return request<Trip[]>(`/v1/trips${qs ? `?${qs}` : ''}`);
  },

  cancelTrip: (tripId: string) =>
    request<CancelTripResponse>(`/v1/trips/${tripId}/cancel`, {
      method: 'POST',
      body: '{}',
    }),

  adminModules: () => request<ModuleInfo[]>('/v1/admin/modules'),
};

export type { ApiResponse, SearchResult, ModuleInfo };
