import React, { createContext, useContext, useState, useEffect } from 'react';
import { toast } from '@/hooks/use-toast';
import { cartService, CartItem, Cart } from '@/lib/services/cartService';

interface CartContextType {
  items: CartItem[];
  addToCart: (productId: string, quantity?: number, specialInstructions?: string, productDetails?: { name: string; price: number; image: string }) => Promise<void>;
  removeFromCart: (productId: string) => Promise<void>;
  updateQuantity: (productId: string, quantity: number) => Promise<void>;
  clearCart: () => Promise<void>;
  total: number;
  itemCount: number;
  loading: boolean;
  retryLoadCart: () => Promise<void>;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [items, setItems] = useState<CartItem[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    // Load cart from localStorage
    loadCart();
  }, []);

  const loadCart = async () => {
    try {
      setLoading(true);
      const cart = await cartService.getCart();
      setItems(cart.items || []);
    } catch (error) {
      console.error('Failed to load cart:', error);
      toast({
        title: "Failed to load cart",
        description: "Unable to load your cart. Please refresh the page.",
        variant: "destructive",
      });
      
      // Fallback to empty cart
      setItems([]);
    } finally {
      setLoading(false);
    }
  };

  const addToCart = async (productId: string, quantity: number = 1, specialInstructions?: string, productDetails?: { name: string; price: number; image: string }) => {
    try {
      console.log('=== ADDING TO CART ===');
      console.log('Product ID:', productId);
      console.log('Quantity:', quantity);
      console.log('Product Details:', productDetails);
      
      setLoading(true);
      const cart = await cartService.addItemToCart(productId, quantity, specialInstructions, productDetails);
      console.log('Cart after adding:', cart);
      setItems(cart.items || []);
      
      toast({
        title: "Added to Cart",
        description: "Item added to your cart",
      });
    } catch (error) {
      console.error('Add to cart error:', error);
      console.error('Error details:', error);
      toast({
        title: "Failed to Add Item",
        description: error instanceof Error ? error.message : "An error occurred",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const removeFromCart = async (productId: string) => {
    try {
      setLoading(true);
      const cart = await cartService.removeItemFromCart(productId);
      setItems(cart.items || []);
      
      toast({
        title: "Removed from Cart",
        description: "Item removed from your cart",
      });
    } catch (error) {
      toast({
        title: "Failed to Remove Item",
        description: error instanceof Error ? error.message : "An error occurred",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const updateQuantity = async (productId: string, quantity: number) => {
    try {
      setLoading(true);
      const cart = await cartService.updateItemQuantity(productId, quantity);
      setItems(cart.items || []);
    } catch (error) {
      toast({
        title: "Failed to Update Quantity",
        description: error instanceof Error ? error.message : "An error occurred",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const clearCart = async () => {
    try {
      setLoading(true);
      await cartService.clearCart();
      setItems([]);
      
      toast({
        title: "Cart Cleared",
        description: "All items removed from your cart",
      });
    } catch (error) {
      toast({
        title: "Failed to Clear Cart",
        description: error instanceof Error ? error.message : "An error occurred",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const retryLoadCart = async () => {
    await loadCart();
  };

  const total = items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <CartContext.Provider
      value={{ items, addToCart, removeFromCart, updateQuantity, clearCart, total, itemCount, loading, retryLoadCart }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (context === undefined) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};
