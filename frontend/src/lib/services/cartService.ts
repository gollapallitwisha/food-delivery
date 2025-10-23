// Types
export interface CartItem {
  id: string;
  product: {
    id: string;
    name: string;
    price: number;
    image: string;
    availability: {
      isAvailable: boolean;
    };
  };
  quantity: number;
  specialInstructions?: string;
  addedAt: string;
}

export interface Cart {
  id: string;
  items: CartItem[];
  itemCount: number;
  totalPrice: number;
  createdAt: string;
  updatedAt: string;
}

export interface CartSummary {
  itemCount: number;
  totalPrice: number;
  items: Array<{
    product: string;
    quantity: number;
    specialInstructions?: string;
    addedAt: string;
  }>;
}

export interface AddToCartData {
  product: string;
  quantity: number;
  specialInstructions?: string;
}

export interface UpdateCartItemData {
  quantity: number;
}

// Local Storage Keys
const CART_STORAGE_KEY = 'cart';

// Clear old cart format and start fresh
const clearOldCartFormat = (): void => {
  try {
    const cartData = localStorage.getItem(CART_STORAGE_KEY);
    if (cartData) {
      const parsed = JSON.parse(cartData);
      if (Array.isArray(parsed)) {
        console.log('Clearing old array cart format');
        localStorage.removeItem(CART_STORAGE_KEY);
      }
    }
  } catch (error) {
    console.error('Error clearing old cart format:', error);
  }
};

// Helper functions for localStorage
const getCartFromStorage = (): Cart => {
  try {
    const cartData = localStorage.getItem(CART_STORAGE_KEY);
    if (cartData) {
      const parsed = JSON.parse(cartData);
      
      // If the stored data is an array (old format), convert it to Cart object
      if (Array.isArray(parsed)) {
        console.log('Converting array cart to Cart object');
        const cart: Cart = {
          id: 'local-cart',
          items: parsed,
          itemCount: parsed.reduce((sum, item) => sum + item.quantity, 0),
          totalPrice: parsed.reduce((sum, item) => sum + (item.product.price * item.quantity), 0),
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        };
        // Save the converted cart back to localStorage
        saveCartToStorage(cart);
        return cart;
      }
      
      // If it's already a Cart object, return it
      if (parsed && typeof parsed === 'object' && parsed.items) {
        return parsed;
      }
    }
  } catch (error) {
    console.error('Error parsing cart from localStorage:', error);
  }
  
  // Return default empty cart
  return {
    id: 'local-cart',
    items: [],
    itemCount: 0,
    totalPrice: 0,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };
};

const saveCartToStorage = (cart: Cart): void => {
  try {
    cart.updatedAt = new Date().toISOString();
    console.log('Saving cart to localStorage:', cart);
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    console.log('Cart saved successfully to localStorage');
  } catch (error) {
    console.error('Error saving cart to localStorage:', error);
  }
};

const generateCartItemId = (): string => {
  return `item_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
};

// Cart Service
export const cartService = {
  // Get user's cart
  getCart: async (): Promise<Cart> => {
    return getCartFromStorage();
  },

  // Get cart summary
  getCartSummary: async (): Promise<CartSummary> => {
    const cart = getCartFromStorage();
    return {
      itemCount: cart.itemCount,
      totalPrice: cart.totalPrice,
      items: cart.items.map(item => ({
        product: item.product.id,
        quantity: item.quantity,
        specialInstructions: item.specialInstructions,
        addedAt: item.addedAt,
      })),
    };
  },

  // Add item to cart
  addToCart: async (data: AddToCartData): Promise<Cart> => {
    const cart = getCartFromStorage();
    
    // Check if item already exists
    const existingItemIndex = cart.items.findIndex(item => item.product.id === data.product);
    
    if (existingItemIndex !== -1) {
      // Update existing item quantity
      cart.items[existingItemIndex].quantity += data.quantity;
      cart.items[existingItemIndex].specialInstructions = data.specialInstructions || cart.items[existingItemIndex].specialInstructions;
    } else {
      // Add new item (we'll need product details from somewhere)
      // For now, we'll create a minimal product object
      const newItem: CartItem = {
        id: generateCartItemId(),
        product: {
          id: data.product,
          name: 'Product', // This will be updated when we have product details
          price: 0, // This will be updated when we have product details
          image: '', // This will be updated when we have product details
          availability: { isAvailable: true },
        },
        quantity: data.quantity,
        specialInstructions: data.specialInstructions,
        addedAt: new Date().toISOString(),
      };
      cart.items.push(newItem);
    }
    
    // Recalculate totals
    cart.itemCount = cart.items.reduce((sum, item) => sum + item.quantity, 0);
    cart.totalPrice = cart.items.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);
    
    saveCartToStorage(cart);
    return cart;
  },

  // Update cart item quantity
  updateCartItem: async (productId: string, data: UpdateCartItemData): Promise<Cart> => {
    const cart = getCartFromStorage();
    const itemIndex = cart.items.findIndex(item => item.product.id === productId);
    
    if (itemIndex !== -1) {
      cart.items[itemIndex].quantity = data.quantity;
      
      // Recalculate totals
      cart.itemCount = cart.items.reduce((sum, item) => sum + item.quantity, 0);
      cart.totalPrice = cart.items.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);
      
      saveCartToStorage(cart);
    }
    
    return cart;
  },

  // Remove item from cart
  removeFromCart: async (productId: string): Promise<Cart> => {
    const cart = getCartFromStorage();
    cart.items = cart.items.filter(item => item.product.id !== productId);
    
    // Recalculate totals
    cart.itemCount = cart.items.reduce((sum, item) => sum + item.quantity, 0);
    cart.totalPrice = cart.items.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);
    
    saveCartToStorage(cart);
    return cart;
  },

  // Clear cart
  clearCart: async (): Promise<void> => {
    const emptyCart: Cart = {
      id: 'local-cart',
      items: [],
      itemCount: 0,
      totalPrice: 0,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    saveCartToStorage(emptyCart);
  },

  // Helper function to clear old cart format and start fresh
  clearOldCartFormat: (): void => {
    clearOldCartFormat();
  },

  // Helper function to add item to cart with product details
  addItemToCart: async (productId: string, quantity: number = 1, specialInstructions?: string, productDetails?: { name: string; price: number; image: string }): Promise<Cart> => {
    console.log('=== CART SERVICE - ADDING ITEM ===');
    console.log('Product ID:', productId);
    console.log('Quantity:', quantity);
    console.log('Product Details:', productDetails);
    
    const cart = getCartFromStorage();
    console.log('Current cart:', cart);
    
    // Check if item already exists
    const existingItemIndex = cart.items.findIndex(item => item.product.id === productId);
    console.log('Existing item index:', existingItemIndex);
    
    if (existingItemIndex !== -1) {
      // Update existing item quantity
      cart.items[existingItemIndex].quantity += quantity;
      cart.items[existingItemIndex].specialInstructions = specialInstructions || cart.items[existingItemIndex].specialInstructions;
      console.log('Updated existing item');
    } else {
      // Add new item with product details
      const newItem: CartItem = {
        id: generateCartItemId(),
        product: {
          id: productId,
          name: productDetails?.name || 'Product',
          price: productDetails?.price || 0,
          image: productDetails?.image || '',
          availability: { isAvailable: true },
        },
        quantity,
        specialInstructions,
        addedAt: new Date().toISOString(),
      };
      console.log('New item to add:', newItem);
      cart.items.push(newItem);
      console.log('Added new item to cart');
    }
    
    // Recalculate totals
    cart.itemCount = cart.items.reduce((sum, item) => sum + item.quantity, 0);
    cart.totalPrice = cart.items.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);
    
    console.log('Cart before saving:', cart);
    saveCartToStorage(cart);
    console.log('Cart saved to localStorage');
    
    return cart;
  },

  // Helper function to update item quantity
  updateItemQuantity: async (productId: string, quantity: number): Promise<Cart> => {
    if (quantity <= 0) {
      return await cartService.removeFromCart(productId);
    }
    
    return await cartService.updateCartItem(productId, { quantity });
  },

  // Helper function to remove item from cart
  removeItemFromCart: async (productId: string): Promise<Cart> => {
    return await cartService.removeFromCart(productId);
  },

  // Helper function to update product details in cart items
  updateProductDetails: (productId: string, productDetails: { name: string; price: number; image: string }): void => {
    const cart = getCartFromStorage();
    const itemIndex = cart.items.findIndex(item => item.product.id === productId);
    
    if (itemIndex !== -1) {
      cart.items[itemIndex].product.name = productDetails.name;
      cart.items[itemIndex].product.price = productDetails.price;
      cart.items[itemIndex].product.image = productDetails.image;
      
      // Recalculate totals
      cart.totalPrice = cart.items.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);
      
      saveCartToStorage(cart);
    }
  },
};


