
const API_BASE_URL = 'http://localhost:5000/api'; // This will be updated once you share backend files

interface ApiClient {
  request<T>(endpoint: string, options?: RequestInit): Promise<T>;
  get<T>(endpoint: string): Promise<T>;
  post<T>(endpoint: string, body: any): Promise<T>;
  put<T>(endpoint: string, body: any): Promise<T>;
  delete<T>(endpoint: string): Promise<T>;
}

export const apiClient: ApiClient = {
  // Use explicit typing for the request method to handle generics correctly
  async request<T>(endpoint: string, options: RequestInit = {}): Promise<T> {
    const token = localStorage.getItem('gurukul_token');
    
    const headers: HeadersInit = {
      'Content-Type': 'application/json',
      ...(token ? { 'Authorization': `Bearer ${token}` } : {}),
      ...(options.headers || {}),
    };

    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
      ...options,
      headers,
    });

    if (response.status === 401) {
      // Token expired or invalid
      localStorage.removeItem('gurukul_token');
      localStorage.removeItem('gurukul_active_user');
      window.location.href = '/';
      throw new Error('Session expired');
    }

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(errorData.message || 'Something went wrong');
    }

    return response.json();
  },

  // Fixed: Added 'this: ApiClient' to allow generic calls to 'request'
  get<T>(this: ApiClient, endpoint: string): Promise<T> {
    return this.request<T>(endpoint, { method: 'GET' });
  },

  // Fixed: Added 'this: ApiClient' to allow generic calls to 'request'
  post<T>(this: ApiClient, endpoint: string, body: any): Promise<T> {
    return this.request<T>(endpoint, {
      method: 'POST',
      body: JSON.stringify(body),
    });
  },

  // Fixed: Added 'this: ApiClient' to allow generic calls to 'request'
  put<T>(this: ApiClient, endpoint: string, body: any): Promise<T> {
    return this.request<T>(endpoint, {
      method: 'PUT',
      body: JSON.stringify(body),
    });
  },

  // Fixed: Added 'this: ApiClient' to allow generic calls to 'request'
  delete<T>(this: ApiClient, endpoint: string): Promise<T> {
    return this.request<T>(endpoint, { method: 'DELETE' });
  }
};
