import { useState, useEffect } from 'react';
import { Navigation } from '@/components/Navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { useCart } from '@/contexts/CartContext';
import { productService, Product } from '@/lib/services/productService';
import { Plus, Loader2 } from 'lucide-react';

const Items = () => {
  const { addToCart } = useCart();
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<string[]>(['All']);
  const [loading, setLoading] = useState(true);

  // Debug products state changes
  useEffect(() => {
    console.log('=== PRODUCTS STATE CHANGED ===');
    console.log('Products length:', products.length);
    console.log('Products:', products);
    console.log('Loading:', loading);
  }, [products, loading]);

  useEffect(() => {
    loadProducts();
    loadCategories();
  }, []);

  useEffect(() => {
    if (selectedCategory !== 'All') {
      loadProductsByCategory(selectedCategory);
    } else {
      loadProducts();
    }
  }, [selectedCategory]);

  const loadProducts = async () => {
    try {
      setLoading(true);
      console.log('=== LOADING ALL PRODUCTS ===');
      console.log('Loading products...');
      const response = await productService.getProducts();
      console.log('Raw response:', response);
      console.log('Response type:', typeof response);
      console.log('Response keys:', Object.keys(response || {}));
      console.log('Response.data:', response?.data);
      console.log('Response.data type:', typeof response?.data);
      console.log('Is response.data array?', Array.isArray(response?.data));
      console.log('Response.data length:', response?.data?.length);
      
      // Handle both response structures
      let productsToSet = [];
      if (response?.data && Array.isArray(response.data)) {
        // Standard API response structure
        productsToSet = response.data;
        console.log('Using response.data');
      } else if (Array.isArray(response)) {
        // Direct array response
        productsToSet = response;
        console.log('Using direct response array');
      } else {
        console.log('No valid products found in response');
        productsToSet = [];
      }
      
      console.log('Products to set:', productsToSet);
      console.log('Products to set length:', productsToSet.length);
      
      setProducts(productsToSet);
      console.log('Products state set successfully');
    } catch (error) {
      console.error('Failed to load products:', error);
      console.error('Error details:', error);
      setProducts([]); // Set empty array on error
    } finally {
      setLoading(false);
      console.log('Loading finished');
    }
  };

  const loadCategories = async () => {
    try {
      console.log('Loading categories...');
      const response = await productService.getCategories();
      console.log('Categories response:', response);
      setCategories(['All', ...(response || [])]);
      console.log('Categories set:', ['All', ...(response || [])]);
    } catch (error) {
      console.error('Failed to load categories:', error);
      setCategories(['All']); // Set default categories on error
    }
  };

  const loadProductsByCategory = async (category: string) => {
    try {
      setLoading(true);
      console.log(`Loading products for category: ${category}`);
      const response = await productService.getProductsByCategory(category);
      console.log('Category products response:', response);
      console.log('Category response type:', typeof response);
      console.log('Is category response array?', Array.isArray(response));
      setProducts(response || []);
      console.log('Category products set:', response || []);
    } catch (error) {
      console.error('Failed to load products by category:', error);
      setProducts([]); // Set empty array on error
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2">Our Menu</h1>
          <p className="text-muted-foreground">Choose from our delicious selection</p>
        </div>

        {/* Category Filter */}
        <div className="flex gap-2 mb-8 overflow-x-auto pb-2">
          {(categories || []).map((category) => (
            <Button
              key={category}
              variant={selectedCategory === category ? 'default' : 'outline'}
              onClick={() => setSelectedCategory(category)}
              className="whitespace-nowrap"
            >
              {category}
            </Button>
          ))}
        </div>

        {/* Products Grid */}
        {(() => {
          console.log('=== RENDER LOGIC ===');
          console.log('Loading:', loading);
          console.log('Products length:', (products || []).length);
          console.log('Products:', products);
          
          if (loading) {
            console.log('Rendering loading state');
            return (
              <div className="flex justify-center items-center py-16">
                <Loader2 className="h-8 w-8 animate-spin text-primary" />
              </div>
            );
          }
          
          if ((products || []).length === 0) {
            console.log('Rendering no products state');
            return (
              <div className="text-center py-16">
                <h3 className="text-xl font-semibold mb-2">No products found</h3>
                <p className="text-muted-foreground">
                  {selectedCategory === 'All' 
                    ? 'No products are available at the moment.' 
                    : `No products found in the "${selectedCategory}" category.`
                  }
                </p>
              </div>
            );
          }
          
          console.log('Rendering products grid');
          return (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {(products || []).map((product) => (
                <Card key={product.id} className="overflow-hidden hover:shadow-lg transition-shadow">
                  <div className="aspect-video overflow-hidden">
                    <img 
                      src={product.primaryImage || product.images[0]?.url || '/placeholder.svg'} 
                      alt={product.name}
                      className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <CardHeader>
                    <div className="flex justify-between items-start">
                      <CardTitle className="text-lg">{product.name}</CardTitle>
                      <Badge variant="secondary">{product.category}</Badge>
                    </div>
                    <CardDescription className="line-clamp-2">
                      {product.description}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center justify-between">
                      <p className="text-2xl font-bold text-primary">${product.price.toFixed(2)}</p>
                      {product.originalPrice && product.originalPrice > product.price && (
                        <p className="text-sm text-muted-foreground line-through">
                          ${product.originalPrice.toFixed(2)}
                        </p>
                      )}
                    </div>
                    {product.discountPercentage && product.discountPercentage > 0 && (
                      <Badge variant="destructive" className="mt-2">
                        {product.discountPercentage}% OFF
                      </Badge>
                    )}
                  </CardContent>
                  <CardFooter>
                    <Button 
                      className="w-full"
                      onClick={() => addToCart(product.id, 1, undefined, {
                        name: product.name,
                        price: product.price,
                        image: product.images?.[0]?.url || product.primaryImage || ''
                      })}
                      disabled={!product.availability.isAvailable}
                    >
                      <Plus className="mr-2 h-4 w-4" />
                      {product.availability.isAvailable ? 'Add to Cart' : 'Unavailable'}
                    </Button>
                  </CardFooter>
                </Card>
              ))}
            </div>
          );
        })()}
      </div>
    </div>
  );
};

export default Items;
