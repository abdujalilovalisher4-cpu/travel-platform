export interface User {
  userId: string;
  email: string;
  name: string;
}

export interface AuthState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
}

export interface SearchResult {
  id: string;
  from: string;
  to: string;
  price: number;
  currency: string;
  moduleId?: string;
  moduleName?: string;
  title?: string;
  description?: string;
  capacity?: number;
  estimatedDuration?: string;
  estimatedDistance?: string;
  type?: string;
}

export interface ModuleInfo {
  id: string;
  name: string;
  version: string;
  methods?: string[];
}

export interface TripItem {
  tripItemId: string;
  moduleId: string;
  moduleName: string;
  details: Record<string, unknown>;
  priceSnapshot: {
    amount: number;
    currency: string;
  };
  status: string;
}

export interface Trip {
  id: string;
  userId: string;
  status: string;
  items: TripItem[];
  total: number;
  currency: string;
  createdAt: string;
  updatedAt: string;
}

export interface ApiResponse<T = unknown> {
  success: boolean;
  data: T;
  meta?: Record<string, unknown>;
  timestamp?: string;
  error?: { code: string; message: string };
}

export interface LoginResponse {
  userId: string;
  email: string;
  name: string;
  token: string;
}

export interface ConfirmTripResponse {
  id: string;
  status: string;
  items: TripItem[];
  total: number;
  currency: string;
}

export interface CancelTripResponse {
  trip: Trip;
  totalRefund: number;
}

export interface BookingFormData {
  passengerName: string;
  phone: string;
  email: string;
  pickupDate: string;
  pickupTime: string;
  passengers: number;
  specialInstructions: string;
}

export interface Toast {
  id: string;
  type: 'success' | 'error' | 'info' | 'warning';
  message: string;
  duration?: number;
}

export interface BookingStep {
  id: number;
  title: string;
  description: string;
}

export interface PopularDestination {
  city: string;
  country: string;
  image: string;
  price: number;
  slug: string;
}
