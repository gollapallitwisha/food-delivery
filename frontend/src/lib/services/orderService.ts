import { apiClient, ApiResponse, handleApiError } from '../api';

// Types
export interface OrderItem {
  product: {
    id: string;
    name: string;
    price: number;
    image: string;
  };
  name: string;
  price: number;
  quantity: number;
  image: string;
  specialInstructions?: string;
}

export interface DeliveryAddress {
  street: string;
  city: string;
  zipCode: string;
  phone: string;
  instructions?: string;
}

export interface OrderPricing {
  subtotal: number;
  deliveryFee: number;
  tax: number;
  discount: number;
  total: number;
}

export interface TrackingEvent {
  status: string;
  timestamp: string;
  note: string;
}

export interface OrderRating {
  food?: number;
  delivery?: number;
  overall?: number;
  review?: string;
}

export interface Order {
  id: string;
  orderNumber: string;
  customer: {
    id: string;
    name: string;
    email: string;
    phone?: string;
  };
  items: OrderItem[];
  deliveryAddress: DeliveryAddress;
  pricing: OrderPricing;
  status: 'pending' | 'confirmed' | 'preparing' | 'ready' | 'out_for_delivery' | 'delivered' | 'cancelled';
  paymentStatus: 'pending' | 'paid' | 'failed' | 'refunded';
  paymentMethod: 'cash' | 'card' | 'stripe' | 'paypal';
  paymentIntentId?: string;
  estimatedDeliveryTime?: string;
  actualDeliveryTime?: string;
  deliveryPerson?: {
    id: string;
    name: string;
    email: string;
    phone?: string;
  };
  notes?: string;
  trackingEvents: TrackingEvent[];
  rating?: OrderRating;
  createdAt: string;
  updatedAt: string;
  duration?: number;
  isDelivered?: boolean;
}

export interface CreateOrderData {
  items: Array<{
    product: string;
    quantity: number;
    specialInstructions?: string;
  }>;
  deliveryAddress: DeliveryAddress;
  paymentMethod?: 'cash' | 'card' | 'stripe' | 'paypal';
  notes?: string;
}

export interface UpdateOrderStatusData {
  status: string;
  note?: string;
}

export interface RateOrderData {
  food: number;
  delivery: number;
  overall: number;
  review?: string;
}

export interface OrdersResponse {
  success: boolean;
  count: number;
  total: number;
  page: number;
  pages: number;
  data: Order[];
}

export interface OrderStats {
  stats: Array<{
    _id: string;
    count: number;
    totalRevenue: number;
  }>;
  totalOrders: number;
  totalRevenue: number;
}

// Order Service
export const orderService = {
  // Create new order
  createOrder: async (data: CreateOrderData): Promise<Order> => {
    try {
      const response = await apiClient.post<ApiResponse<Order>>('/orders', data);
      
      if (response.success && response.data) {
        return response.data;
      }
      
      throw new Error(response.message || 'Failed to create order');
    } catch (error) {
      throw new Error(handleApiError(error));
    }
  },

  // Get user's orders
  getMyOrders: async (page: number = 1, limit: number = 10): Promise<OrdersResponse> => {
    try {
      const response = await apiClient.get<ApiResponse<OrdersResponse>>(`/orders/my-orders?page=${page}&limit=${limit}`);
      
      if (response.success && response.data) {
        return response.data;
      }
      
      throw new Error(response.message || 'Failed to fetch orders');
    } catch (error) {
      throw new Error(handleApiError(error));
    }
  },

  // Get single order
  getOrder: async (id: string): Promise<Order> => {
    try {
      const response = await apiClient.get<ApiResponse<Order>>(`/orders/${id}`);
      
      if (response.success && response.data) {
        return response.data;
      }
      
      throw new Error(response.message || 'Order not found');
    } catch (error) {
      throw new Error(handleApiError(error));
    }
  },

  // Update order status (Admin/Delivery)
  updateOrderStatus: async (id: string, data: UpdateOrderStatusData): Promise<Order> => {
    try {
      const response = await apiClient.put<ApiResponse<Order>>(`/orders/${id}/status`, data);
      
      if (response.success && response.data) {
        return response.data;
      }
      
      throw new Error(response.message || 'Failed to update order status');
    } catch (error) {
      throw new Error(handleApiError(error));
    }
  },

  // Assign delivery person (Admin)
  assignDeliveryPerson: async (id: string, deliveryPersonId: string): Promise<Order> => {
    try {
      const response = await apiClient.put<ApiResponse<Order>>(`/orders/${id}/assign`, { deliveryPersonId });
      
      if (response.success && response.data) {
        return response.data;
      }
      
      throw new Error(response.message || 'Failed to assign delivery person');
    } catch (error) {
      throw new Error(handleApiError(error));
    }
  },

  // Rate order
  rateOrder: async (id: string, data: RateOrderData): Promise<Order> => {
    try {
      const response = await apiClient.put<ApiResponse<Order>>(`/orders/${id}/rate`, data);
      
      if (response.success && response.data) {
        return response.data;
      }
      
      throw new Error(response.message || 'Failed to rate order');
    } catch (error) {
      throw new Error(handleApiError(error));
    }
  },

  // Cancel order
  cancelOrder: async (id: string): Promise<Order> => {
    try {
      const response = await apiClient.put<ApiResponse<Order>>(`/orders/${id}/cancel`);
      
      if (response.success && response.data) {
        return response.data;
      }
      
      throw new Error(response.message || 'Failed to cancel order');
    } catch (error) {
      throw new Error(handleApiError(error));
    }
  },

  // Get all orders (Admin)
  getAllOrders: async (filters: {
    status?: string;
    startDate?: string;
    endDate?: string;
    page?: number;
    limit?: number;
  } = {}): Promise<OrdersResponse> => {
    try {
      const params = new URLSearchParams();
      
      Object.entries(filters).forEach(([key, value]) => {
        if (value !== undefined && value !== null && value !== '') {
          params.append(key, value.toString());
        }
      });

      const response = await apiClient.get<ApiResponse<OrdersResponse>>(`/orders/admin/all?${params.toString()}`);
      
      if (response.success && response.data) {
        return response.data;
      }
      
      throw new Error(response.message || 'Failed to fetch orders');
    } catch (error) {
      throw new Error(handleApiError(error));
    }
  },

  // Get order statistics (Admin)
  getOrderStats: async (): Promise<OrderStats> => {
    try {
      const response = await apiClient.get<ApiResponse<OrderStats>>('/orders/stats');
      
      if (response.success && response.data) {
        return response.data;
      }
      
      throw new Error(response.message || 'Failed to fetch order statistics');
    } catch (error) {
      throw new Error(handleApiError(error));
    }
  },

  // Helper function to get order status color
  getOrderStatusColor: (status: string): string => {
    const statusColors: Record<string, string> = {
      pending: 'bg-yellow-100 text-yellow-800',
      confirmed: 'bg-blue-100 text-blue-800',
      preparing: 'bg-orange-100 text-orange-800',
      ready: 'bg-purple-100 text-purple-800',
      out_for_delivery: 'bg-indigo-100 text-indigo-800',
      delivered: 'bg-green-100 text-green-800',
      cancelled: 'bg-red-100 text-red-800'
    };
    
    return statusColors[status] || 'bg-gray-100 text-gray-800';
  },

  // Helper function to get order status text
  getOrderStatusText: (status: string): string => {
    const statusTexts: Record<string, string> = {
      pending: 'Pending',
      confirmed: 'Confirmed',
      preparing: 'Preparing',
      ready: 'Ready',
      out_for_delivery: 'Out for Delivery',
      delivered: 'Delivered',
      cancelled: 'Cancelled'
    };
    
    return statusTexts[status] || status;
  }
};


