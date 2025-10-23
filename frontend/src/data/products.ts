export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  category: string;
}

export const products: Product[] = [
  {
    id: '1',
    name: 'Margherita Pizza',
    description: 'Classic pizza with fresh mozzarella, tomatoes, and basil',
    price: 12.99,
    image: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=400',
    category: 'Pizza',
  },
  {
    id: '2',
    name: 'Chicken Burger',
    description: 'Grilled chicken with lettuce, tomato, and special sauce',
    price: 9.99,
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400',
    category: 'Burgers',
  },
  {
    id: '3',
    name: 'Caesar Salad',
    description: 'Crispy romaine lettuce with parmesan and croutons',
    price: 7.99,
    image: 'https://images.unsplash.com/photo-1546793665-c74683f339c1?w=400',
    category: 'Salads',
  },
  {
    id: '4',
    name: 'Spaghetti Carbonara',
    description: 'Creamy pasta with bacon, egg, and parmesan',
    price: 13.99,
    image: 'https://images.unsplash.com/photo-1612874742237-6526221588e3?w=400',
    category: 'Pasta',
  },
  {
    id: '5',
    name: 'Pepperoni Pizza',
    description: 'Loaded with pepperoni and melted cheese',
    price: 14.99,
    image: 'https://images.unsplash.com/photo-1628840042765-356cda07504e?w=400',
    category: 'Pizza',
  },
  {
    id: '6',
    name: 'Beef Burger',
    description: 'Juicy beef patty with cheese and caramelized onions',
    price: 11.99,
    image: 'https://images.unsplash.com/photo-1550547660-d9450f859349?w=400',
    category: 'Burgers',
  },
  {
    id: '7',
    name: 'Greek Salad',
    description: 'Fresh vegetables with feta cheese and olives',
    price: 8.99,
    image: 'https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=400',
    category: 'Salads',
  },
  {
    id: '8',
    name: 'Pad Thai',
    description: 'Traditional Thai noodles with peanuts and lime',
    price: 12.99,
    image: 'https://images.unsplash.com/photo-1559314809-0d155014e29e?w=400',
    category: 'Asian',
  },
  {
    id: '9',
    name: 'Chocolate Lava Cake',
    description: 'Warm chocolate cake with molten center',
    price: 6.99,
    image: 'https://images.unsplash.com/photo-1624353365286-3f8d62daad51?w=400',
    category: 'Desserts',
  },
  {
    id: '10',
    name: 'Fresh Lemonade',
    description: 'Refreshing homemade lemonade',
    price: 3.99,
    image: 'https://images.unsplash.com/photo-1523677011781-c91d1bbe2f8d?w=400',
    category: 'Drinks',
  },
];
