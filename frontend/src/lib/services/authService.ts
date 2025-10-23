import { apiClient, ApiResponse, handleApiError } from '../api';

// Types
export interface User {
  id: string;
  name: string;
  email: string;
  phone?: string;
  role: 'customer' | 'admin' | 'delivery';
  avatar?: string;
  address?: {
    street?: string;
    city?: string;
    zipCode?: string;
    country?: string;
  };
  preferences?: {
    notifications: {
      email: boolean;
      sms: boolean;
    };
    dietaryRestrictions?: string[];
  };
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface RegisterData {
  name: string;
  email: string;
  password: string;
  phone?: string;
}

export interface UpdateUserData {
  name?: string;
  email?: string;
  phone?: string;
  address?: {
    street?: string;
    city?: string;
    zipCode?: string;
    country?: string;
  };
  preferences?: {
    notifications: {
      email: boolean;
      sms: boolean;
    };
    dietaryRestrictions?: string[];
  };
}

export interface ChangePasswordData {
  currentPassword: string;
  newPassword: string;
}

export interface AuthResponse {
  success: boolean;
  token: string;
  user: User;
}

// Auth Service
export const authService = {
  // Register new user
  register: async (data: RegisterData): Promise<AuthResponse> => {
    try {
      const response = await apiClient.post<ApiResponse<AuthResponse>>('/auth/register', data);
      
      // Check if response has the expected structure
      if (response && response.success && response.data) {
        // Store token and user data
        localStorage.setItem('token', response.data.token);
        localStorage.setItem('user', JSON.stringify(response.data.user));
        return response.data;
      }
      
      // If response doesn't have the expected structure, check if it's the auth data directly
      if (response && (response as any).token && (response as any).user) {
        // Store token and user data
        localStorage.setItem('token', (response as any).token);
        localStorage.setItem('user', JSON.stringify((response as any).user));
        return response as any;
      }
      
      throw new Error(response?.message || 'Registration failed');
    } catch (error) {
      console.error('Registration error:', error);
      throw new Error(handleApiError(error));
    }
  },

  // Login user
  login: async (credentials: LoginCredentials): Promise<AuthResponse> => {
    try {
      const response = await apiClient.post<ApiResponse<AuthResponse>>('/auth/login', credentials);
      
      // Check if response has the expected structure
      if (response && response.success && response.data) {
        // Store token and user data
        localStorage.setItem('token', response.data.token);
        localStorage.setItem('user', JSON.stringify(response.data.user));
        return response.data;
      }
      
      // If response doesn't have the expected structure, check if it's the auth data directly
      if (response && (response as any).token && (response as any).user) {
        // Store token and user data
        localStorage.setItem('token', (response as any).token);
        localStorage.setItem('user', JSON.stringify((response as any).user));
        return response as any;
      }
      
      throw new Error(response?.message || 'Login failed');
    } catch (error) {
      console.error('Login error:', error);
      throw new Error(handleApiError(error));
    }
  },

  // Get current user
  getCurrentUser: async (): Promise<User> => {
    try {
      const response = await apiClient.get<ApiResponse<User>>('/auth/me');
      
      // Check if response has the expected structure
      if (response && response.success && response.data) {
        // Update stored user data
        localStorage.setItem('user', JSON.stringify(response.data));
        return response.data;
      }
      
      // If response doesn't have the expected structure, check if it's the user data directly
      if (response && (response as any).id && (response as any).email) {
        // Update stored user data
        localStorage.setItem('user', JSON.stringify(response));
        return response as any;
      }
      
      throw new Error(response?.message || 'Failed to get user data');
    } catch (error) {
      console.error('Get current user error:', error);
      throw new Error(handleApiError(error));
    }
  },

  // Update user details
  updateUser: async (data: UpdateUserData): Promise<User> => {
    try {
      const response = await apiClient.put<ApiResponse<User>>('/auth/updatedetails', data);
      
      // Check if response has the expected structure
      if (response && response.success && response.data) {
        // Update stored user data
        localStorage.setItem('user', JSON.stringify(response.data));
        return response.data;
      }
      
      // If response doesn't have the expected structure, check if it's the user data directly
      if (response && (response as any).id && (response as any).email) {
        // Update stored user data
        localStorage.setItem('user', JSON.stringify(response));
        return response as any;
      }
      
      throw new Error(response?.message || 'Failed to update user');
    } catch (error) {
      console.error('Update user error:', error);
      throw new Error(handleApiError(error));
    }
  },

  // Change password
  changePassword: async (data: ChangePasswordData): Promise<AuthResponse> => {
    try {
      const response = await apiClient.put<ApiResponse<AuthResponse>>('/auth/updatepassword', data);
      
      // Check if response has the expected structure
      if (response && response.success && response.data) {
        // Update stored token and user data
        localStorage.setItem('token', response.data.token);
        localStorage.setItem('user', JSON.stringify(response.data.user));
        return response.data;
      }
      
      // If response doesn't have the expected structure, check if it's the auth data directly
      if (response && (response as any).token && (response as any).user) {
        // Update stored token and user data
        localStorage.setItem('token', (response as any).token);
        localStorage.setItem('user', JSON.stringify((response as any).user));
        return response as any;
      }
      
      throw new Error(response?.message || 'Failed to change password');
    } catch (error) {
      console.error('Change password error:', error);
      throw new Error(handleApiError(error));
    }
  },

  // Forgot password
  forgotPassword: async (email: string): Promise<void> => {
    try {
      const response = await apiClient.post<ApiResponse>('/auth/forgotpassword', { email });
      
      if (!response.success) {
        throw new Error(response.message || 'Failed to send reset email');
      }
    } catch (error) {
      throw new Error(handleApiError(error));
    }
  },

  // Reset password
  resetPassword: async (resetToken: string, password: string): Promise<AuthResponse> => {
    try {
      const response = await apiClient.put<ApiResponse<AuthResponse>>(`/auth/resetpassword/${resetToken}`, { password });
      
      // Check if response has the expected structure
      if (response && response.success && response.data) {
        // Store token and user data
        localStorage.setItem('token', response.data.token);
        localStorage.setItem('user', JSON.stringify(response.data.user));
        return response.data;
      }
      
      // If response doesn't have the expected structure, check if it's the auth data directly
      if (response && (response as any).token && (response as any).user) {
        // Store token and user data
        localStorage.setItem('token', (response as any).token);
        localStorage.setItem('user', JSON.stringify((response as any).user));
        return response as any;
      }
      
      throw new Error(response?.message || 'Failed to reset password');
    } catch (error) {
      console.error('Reset password error:', error);
      throw new Error(handleApiError(error));
    }
  },

  // Logout user
  logout: async (): Promise<void> => {
    try {
      await apiClient.get('/auth/logout');
    } catch (error) {
      // Even if the API call fails, we should clear local storage
      console.error('Logout API call failed:', error);
    } finally {
      // Clear local storage
      localStorage.removeItem('token');
      localStorage.removeItem('user');
    }
  },

  // Check if user is authenticated
  isAuthenticated: (): boolean => {
    const token = localStorage.getItem('token');
    const user = localStorage.getItem('user');
    return !!(token && user);
  },

  // Get stored user data
  getStoredUser: (): User | null => {
    const userStr = localStorage.getItem('user');
    if (userStr) {
      try {
        return JSON.parse(userStr);
      } catch (error) {
        console.error('Error parsing stored user data:', error);
        localStorage.removeItem('user');
      }
    }
    return null;
  },

  // Get stored token
  getStoredToken: (): string | null => {
    return localStorage.getItem('token');
  }
};


