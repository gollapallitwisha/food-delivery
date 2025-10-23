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
  lastLogin?: string;
  createdAt: string;
  updatedAt: string;
}

export interface UserStats {
  totalOrders: number;
  totalSpent: number;
  ordersByStatus: Array<{
    _id: string;
    count: number;
  }>;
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

export interface UsersResponse {
  success: boolean;
  count: number;
  total: number;
  page: number;
  pages: number;
  data: User[];
}

// User Service
export const userService = {
  // Get user profile
  getUserProfile: async (): Promise<User> => {
    try {
      const response = await apiClient.get<ApiResponse<User>>('/users/profile');
      
      if (response.success && response.data) {
        return response.data;
      }
      
      throw new Error(response.message || 'Failed to fetch user profile');
    } catch (error) {
      throw new Error(handleApiError(error));
    }
  },

  // Update user profile
  updateUserProfile: async (data: UpdateUserData): Promise<User> => {
    try {
      const response = await apiClient.put<ApiResponse<User>>('/users/profile', data);
      
      if (response.success && response.data) {
        return response.data;
      }
      
      throw new Error(response.message || 'Failed to update user profile');
    } catch (error) {
      throw new Error(handleApiError(error));
    }
  },

  // Get user orders
  getUserOrders: async (page: number = 1, limit: number = 10): Promise<any> => {
    try {
      const response = await apiClient.get<ApiResponse<any>>(`/users/orders?page=${page}&limit=${limit}`);
      
      if (response.success && response.data) {
        return response.data;
      }
      
      throw new Error(response.message || 'Failed to fetch user orders');
    } catch (error) {
      throw new Error(handleApiError(error));
    }
  },

  // Get user statistics
  getUserStats: async (): Promise<UserStats> => {
    try {
      const response = await apiClient.get<ApiResponse<UserStats>>('/users/stats');
      
      if (response.success && response.data) {
        return response.data;
      }
      
      throw new Error(response.message || 'Failed to fetch user statistics');
    } catch (error) {
      throw new Error(handleApiError(error));
    }
  },

  // Get all users (Admin)
  getAllUsers: async (filters: {
    role?: string;
    isActive?: boolean;
    page?: number;
    limit?: number;
  } = {}): Promise<UsersResponse> => {
    try {
      const params = new URLSearchParams();
      
      Object.entries(filters).forEach(([key, value]) => {
        if (value !== undefined && value !== null && value !== '') {
          params.append(key, value.toString());
        }
      });

      const response = await apiClient.get<ApiResponse<UsersResponse>>(`/users?${params.toString()}`);
      
      if (response.success && response.data) {
        return response.data;
      }
      
      throw new Error(response.message || 'Failed to fetch users');
    } catch (error) {
      throw new Error(handleApiError(error));
    }
  },

  // Get single user (Admin)
  getUser: async (id: string): Promise<User> => {
    try {
      const response = await apiClient.get<ApiResponse<User>>(`/users/${id}`);
      
      if (response.success && response.data) {
        return response.data;
      }
      
      throw new Error(response.message || 'User not found');
    } catch (error) {
      throw new Error(handleApiError(error));
    }
  },

  // Update user (Admin)
  updateUser: async (id: string, data: UpdateUserData): Promise<User> => {
    try {
      const response = await apiClient.put<ApiResponse<User>>(`/users/${id}`, data);
      
      if (response.success && response.data) {
        return response.data;
      }
      
      throw new Error(response.message || 'Failed to update user');
    } catch (error) {
      throw new Error(handleApiError(error));
    }
  },

  // Delete user (Admin)
  deleteUser: async (id: string): Promise<void> => {
    try {
      const response = await apiClient.delete<ApiResponse>(`/users/${id}`);
      
      if (!response.success) {
        throw new Error(response.message || 'Failed to delete user');
      }
    } catch (error) {
      throw new Error(handleApiError(error));
    }
  },

  // Deactivate user (Admin)
  deactivateUser: async (id: string): Promise<User> => {
    try {
      const response = await apiClient.put<ApiResponse<User>>(`/users/${id}/deactivate`);
      
      if (response.success && response.data) {
        return response.data;
      }
      
      throw new Error(response.message || 'Failed to deactivate user');
    } catch (error) {
      throw new Error(handleApiError(error));
    }
  },

  // Activate user (Admin)
  activateUser: async (id: string): Promise<User> => {
    try {
      const response = await apiClient.put<ApiResponse<User>>(`/users/${id}/activate`);
      
      if (response.success && response.data) {
        return response.data;
      }
      
      throw new Error(response.message || 'Failed to activate user');
    } catch (error) {
      throw new Error(handleApiError(error));
    }
  }
};


