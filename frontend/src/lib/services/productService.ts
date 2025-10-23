import { apiClient, ApiResponse, handleApiError } from '../api';

// Types
export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  originalPrice?: number;
  category: string;
  images: Array<{
    url: string;
    alt: string;
    isPrimary: boolean;
  }>;
  ingredients?: string[];
  allergens?: string[];
  nutritionalInfo?: {
    calories?: number;
    protein?: number;
    carbs?: number;
    fat?: number;
  };
  availability: {
    isAvailable: boolean;
    availableFrom: string;
    availableTo: string;
    daysOfWeek: string[];
  };
  preparationTime: number;
  tags?: string[];
  rating: {
    average: number;
    count: number;
  };
  isFeatured: boolean;
  isPopular: boolean;
  stock: number;
  createdBy: {
    id: string;
    name: string;
    email: string;
  };
  createdAt: string;
  updatedAt: string;
  discountPercentage?: number;
  primaryImage?: string;
}

export interface ProductFilters {
  category?: string;
  minPrice?: number;
  maxPrice?: number;
  search?: string;
  available?: boolean;
  featured?: boolean;
  popular?: boolean;
  page?: number;
  limit?: number;
  sort?: 'name' | 'price' | 'createdAt' | 'rating';
  order?: 'asc' | 'desc';
}

export interface ProductsResponse {
  success: boolean;
  count: number;
  total: number;
  page: number;
  pages: number;
  data: Product[];
}

export interface CategoriesResponse {
  success: boolean;
  data: string[];
}

// Product Service
export const productService = {
  // Get all products with filters
  getProducts: async (filters: ProductFilters = {}): Promise<ProductsResponse> => {
    try {
      const params = new URLSearchParams();
      
      Object.entries(filters).forEach(([key, value]) => {
        if (value !== undefined && value !== null && value !== '') {
          params.append(key, value.toString());
        }
      });

      const response = await apiClient.get<ApiResponse<ProductsResponse>>(`/products?${params.toString()}`);
      
      // Check if response has the expected structure
      if (response && response.success && response.data) {
        return response.data;
      }
      
      // If response doesn't have the expected structure, check if it's the data directly
      if (response && (response as any).data && Array.isArray((response as any).data)) {
        return response as any;
      }
      
      // If response is directly an array (like getProductsByCategory)
      if (response && Array.isArray(response)) {
        // Return the array directly since that's what the frontend expects
        return response as any;
      }
      
      throw new Error(response?.message || 'Failed to fetch products');
    } catch (error) {
      console.error('Get products error:', error);
      throw new Error(handleApiError(error));
    }
  },

  // Get single product
  getProduct: async (id: string): Promise<Product> => {
    try {
      const response = await apiClient.get<ApiResponse<Product>>(`/products/${id}`);
      
      if (response.success && response.data) {
        return response.data;
      }
      
      throw new Error(response.message || 'Product not found');
    } catch (error) {
      throw new Error(handleApiError(error));
    }
  },

  // Get product categories
  getCategories: async (): Promise<string[]> => {
    try {
      const response = await apiClient.get<ApiResponse<string[]>>('/products/categories');
      
      // Check if response has the expected structure
      if (response && response.success && response.data) {
        return response.data;
      }
      
      // If response doesn't have the expected structure, check if it's the data directly
      if (response && Array.isArray(response)) {
        return response;
      }
      
      throw new Error(response?.message || 'Failed to fetch categories');
    } catch (error) {
      console.error('Get categories error:', error);
      throw new Error(handleApiError(error));
    }
  },

  // Get featured products
  getFeaturedProducts: async (): Promise<Product[]> => {
    try {
      const response = await apiClient.get<ApiResponse<Product[]>>('/products/featured');
      
      if (response.success && response.data) {
        return response.data;
      }
      
      throw new Error(response.message || 'Failed to fetch featured products');
    } catch (error) {
      throw new Error(handleApiError(error));
    }
  },

  // Get popular products
  getPopularProducts: async (): Promise<Product[]> => {
    try {
      const response = await apiClient.get<ApiResponse<Product[]>>('/products/popular');
      
      if (response.success && response.data) {
        return response.data;
      }
      
      throw new Error(response.message || 'Failed to fetch popular products');
    } catch (error) {
      throw new Error(handleApiError(error));
    }
  },

  // Search products
  searchProducts: async (query: string): Promise<Product[]> => {
    try {
      const response = await apiClient.get<ApiResponse<Product[]>>(`/products/search?q=${encodeURIComponent(query)}`);
      
      if (response.success && response.data) {
        return response.data;
      }
      
      throw new Error(response.message || 'Search failed');
    } catch (error) {
      throw new Error(handleApiError(error));
    }
  },

  // Get products by category
  getProductsByCategory: async (category: string): Promise<Product[]> => {
    try {
      const response = await apiClient.get<ApiResponse<Product[]>>(`/products/category/${encodeURIComponent(category)}`);
      
      // Check if response has the expected structure
      if (response && response.success && response.data) {
        return response.data;
      }
      
      // If response doesn't have the expected structure, check if it's the data directly
      if (response && Array.isArray(response)) {
        return response;
      }
      
      throw new Error(response?.message || 'Failed to fetch products by category');
    } catch (error) {
      console.error('Get products by category error:', error);
      throw new Error(handleApiError(error));
    }
  },

  // Rate a product
  rateProduct: async (productId: string, rating: number): Promise<Product> => {
    try {
      const response = await apiClient.put<ApiResponse<Product>>(`/products/${productId}/rating`, { rating });
      
      if (response.success && response.data) {
        return response.data;
      }
      
      throw new Error(response.message || 'Failed to rate product');
    } catch (error) {
      throw new Error(handleApiError(error));
    }
  },

  // Create product (Admin only)
  createProduct: async (productData: Partial<Product>): Promise<Product> => {
    try {
      const response = await apiClient.post<ApiResponse<Product>>('/products', productData);
      
      if (response.success && response.data) {
        return response.data;
      }
      
      throw new Error(response.message || 'Failed to create product');
    } catch (error) {
      throw new Error(handleApiError(error));
    }
  },

  // Update product (Admin only)
  updateProduct: async (id: string, productData: Partial<Product>): Promise<Product> => {
    try {
      const response = await apiClient.put<ApiResponse<Product>>(`/products/${id}`, productData);
      
      if (response.success && response.data) {
        return response.data;
      }
      
      throw new Error(response.message || 'Failed to update product');
    } catch (error) {
      throw new Error(handleApiError(error));
    }
  },

  // Delete product (Admin only)
  deleteProduct: async (id: string): Promise<void> => {
    try {
      const response = await apiClient.delete<ApiResponse>(`/products/${id}`);
      
      if (!response.success) {
        throw new Error(response.message || 'Failed to delete product');
      }
    } catch (error) {
      throw new Error(handleApiError(error));
    }
  }
};


