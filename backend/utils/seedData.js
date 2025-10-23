const User = require('../models/User');
const Product = require('../models/Product');

const seedUsers = async () => {
  try {
    // Check if users already exist
    await User.deleteMany({});
    // const userCount = await User.countDocuments();
    // console.log(`Current user count: ${userCount}`);
    // if (userCount > 0) {
    //   console.log('Users already exist, skipping user seeding');
    //   return;
    // }

    // Create admin user
    const adminUser = await User.create({
      name: 'Admin User1',
      email: 'admin@quickdeliver1.com',
      password: 'admin1231',
      role: 'admin',
      phone: '+1234567899'
    });

    // Create delivery user
    const deliveryUser = await User.create({
      name: 'John Delivery',
      email: 'delivery@quickdeliver.com',
      password: 'delivery123',
      role: 'delivery',
      phone: '+1234567891'
    });

    // Create customer user
    const customerUser = await User.create({
      name: 'Jane Customer',
      email: 'customer@quickdeliver.com',
      password: 'customer123',
      role: 'customer',
      phone: '+1234567892',
      address: {
        street: '123 Main St',
        city: 'New York',
        zipCode: '10001',
        country: 'USA'
      }
    });

    console.log('Users seeded successfully');
    console.log(`Created users: ${adminUser.name}, ${deliveryUser.name}, ${customerUser.name}`);
    return { adminUser, deliveryUser, customerUser };
  } catch (error) {
    console.error('Error seeding users:', error);
    throw error;
  }
};

const seedProducts = async (adminUserId) => {
  try {
    // Check if products already exist
    const productCount = await Product.countDocuments();
    console.log(`Current product count: ${productCount}`);
    if (productCount > 0) {
      console.log('Products already exist, skipping product seeding');
      return;
    }

    const products = [
      {
        name: 'Margherita Pizza',
        description: 'Classic pizza with fresh mozzarella, tomatoes, and basil',
        price: 12.99,
        category: 'Pizza',
        images: [{
          url: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=400',
          alt: 'Margherita Pizza',
          isPrimary: true
        }],
        ingredients: ['Mozzarella', 'Tomatoes', 'Basil', 'Olive Oil'],
        preparationTime: 15,
        isFeatured: true,
        createdBy: adminUserId
      },
      {
        name: 'Chicken Burger',
        description: 'Grilled chicken with lettuce, tomato, and special sauce',
        price: 9.99,
        category: 'Burgers',
        images: [{
          url: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400',
          alt: 'Chicken Burger',
          isPrimary: true
        }],
        ingredients: ['Chicken Breast', 'Lettuce', 'Tomato', 'Special Sauce'],
        preparationTime: 12,
        isPopular: true,
        createdBy: adminUserId
      },
      {
        name: 'Caesar Salad',
        description: 'Crispy romaine lettuce with parmesan and croutons',
        price: 7.99,
        category: 'Salads',
        images: [{
          url: 'https://images.unsplash.com/photo-1546793665-c74683f339c1?w=400',
          alt: 'Caesar Salad',
          isPrimary: true
        }],
        ingredients: ['Romaine Lettuce', 'Parmesan', 'Croutons', 'Caesar Dressing'],
        preparationTime: 8,
        createdBy: adminUserId
      },
      {
        name: 'Spaghetti Carbonara',
        description: 'Creamy pasta with bacon, egg, and parmesan',
        price: 13.99,
        category: 'Pasta',
        images: [{
          url: 'https://images.unsplash.com/photo-1612874742237-6526221588e3?w=400',
          alt: 'Spaghetti Carbonara',
          isPrimary: true
        }],
        ingredients: ['Spaghetti', 'Bacon', 'Eggs', 'Parmesan', 'Black Pepper'],
        preparationTime: 20,
        createdBy: adminUserId
      },
      {
        name: 'Pepperoni Pizza',
        description: 'Loaded with pepperoni and melted cheese',
        price: 14.99,
        category: 'Pizza',
        images: [{
          url: 'https://images.unsplash.com/photo-1628840042765-356cda07504e?w=400',
          alt: 'Pepperoni Pizza',
          isPrimary: true
        }],
        ingredients: ['Pepperoni', 'Mozzarella', 'Tomato Sauce'],
        preparationTime: 18,
        isPopular: true,
        createdBy: adminUserId
      },
      {
        name: 'Beef Burger',
        description: 'Juicy beef patty with cheese and caramelized onions',
        price: 11.99,
        category: 'Burgers',
        images: [{
          url: 'https://images.unsplash.com/photo-1550547660-d9450f859349?w=400',
          alt: 'Beef Burger',
          isPrimary: true
        }],
        ingredients: ['Beef Patty', 'Cheese', 'Onions', 'Lettuce', 'Tomato'],
        preparationTime: 15,
        createdBy: adminUserId
      },
      {
        name: 'Greek Salad',
        description: 'Fresh vegetables with feta cheese and olives',
        price: 8.99,
        category: 'Salads',
        images: [{
          url: 'https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=400',
          alt: 'Greek Salad',
          isPrimary: true
        }],
        ingredients: ['Cucumber', 'Tomatoes', 'Feta Cheese', 'Olives', 'Red Onion'],
        preparationTime: 10,
        createdBy: adminUserId
      },
      {
        name: 'Pad Thai',
        description: 'Traditional Thai noodles with peanuts and lime',
        price: 12.99,
        category: 'Asian',
        images: [{
          url: 'https://images.unsplash.com/photo-1559314809-0d155014e29e?w=400',
          alt: 'Pad Thai',
          isPrimary: true
        }],
        ingredients: ['Rice Noodles', 'Shrimp', 'Peanuts', 'Bean Sprouts', 'Lime'],
        preparationTime: 25,
        createdBy: adminUserId
      },
      {
        name: 'Chocolate Lava Cake',
        description: 'Warm chocolate cake with molten center',
        price: 6.99,
        category: 'Desserts',
        images: [{
          url: 'https://images.unsplash.com/photo-1624353365286-3f8d62daad51?w=400',
          alt: 'Chocolate Lava Cake',
          isPrimary: true
        }],
        ingredients: ['Chocolate', 'Butter', 'Eggs', 'Sugar', 'Flour'],
        preparationTime: 30,
        createdBy: adminUserId
      },
      {
        name: 'Fresh Lemonade',
        description: 'Refreshing homemade lemonade',
        price: 3.99,
        category: 'Drinks',
        images: [{
          url: 'https://images.unsplash.com/photo-1523677011781-c91d1bbe2f8d?w=400',
          alt: 'Fresh Lemonade',
          isPrimary: true
        }],
        ingredients: ['Fresh Lemons', 'Sugar', 'Water', 'Ice'],
        preparationTime: 5,
        createdBy: adminUserId
      }
    ];

    const createdProducts = await Product.insertMany(products);
    console.log('Products seeded successfully');
    console.log(`Created ${createdProducts.length} products`);
  } catch (error) {
    console.error('Error seeding products:', error);
    throw error;
  }
};

const seedDatabase = async () => {
  try {
    console.log('Starting database seeding...');
    
    const { adminUser } = await seedUsers();
    await seedProducts(adminUser._id);
    
    console.log('Database seeding completed successfully');
  } catch (error) {
    console.error('Error seeding database:', error);
    throw error;
  }
};

module.exports = {
  seedUsers,
  seedProducts,
  seedDatabase
};

// Run seeding if this file is executed directly
if (require.main === module) {
  const mongoose = require('mongoose');
  require('dotenv').config();

  const runSeeding = async () => {
    try {
      // Connect to MongoDB
      const mongoUri =
      "mongodb+srv://gollapallitwisha_db_user:3zLWZ8YY3kr6idpX@cluster0.ymibupf.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0";
      console.log(`Connecting to MongoDB: ${mongoUri}`);
      await mongoose.connect(mongoUri);
      console.log('Connected to MongoDB');
      console.log(`Database name: ${mongoose.connection.db.databaseName}`);

      // Run the seeding
      await seedDatabase();

      // Verify data was created
      const finalUserCount = await User.countDocuments();
      const finalProductCount = await Product.countDocuments();
      console.log(`Final counts - Users: ${finalUserCount}, Products: ${finalProductCount}`);

      // Close connection
      await mongoose.connection.close();
      console.log('Database connection closed');
      process.exit(0);
    } catch (error) {
      console.error('Seeding failed:', error);
      await mongoose.connection.close();
      process.exit(1);
    }
  };

  runSeeding();
}


