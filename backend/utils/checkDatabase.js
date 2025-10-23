const mongoose = require("mongoose");
const User = require("../models/User");
const Product = require("../models/Product");
require("dotenv").config();

const checkDatabase = async () => {
  try {
    // Connect to MongoDB
    const mongoUri =
      "mongodb+srv://gollapallitwisha_db_user:3zLWZ8YY3kr6idpX@cluster0.ymibupf.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0";
    console.log(`Connecting to MongoDB: ${mongoUri}`);
    await mongoose.connect(mongoUri);
    console.log("Connected to MongoDB");
    console.log(`Database name: ${mongoose.connection.db.databaseName}`);

    // List all collections
    const collections = await mongoose.connection.db
      .listCollections()
      .toArray();
    console.log("\nCollections in database:");
    collections.forEach((col) => {
      console.log(`- ${col.name}`);
    });

    // Check users
    const userCount = await User.countDocuments();
    console.log(`\nUser count: ${userCount}`);
    if (userCount > 0) {
      const users = await User.find({}, "name email role").limit(5);
      console.log("Sample users:");
      users.forEach((user) => {
        console.log(`- ${user.name} (${user.email}) - ${user.role}`);
      });
    }

    // Check products
    const productCount = await Product.countDocuments();
    console.log(`\nProduct count: ${productCount}`);
    if (productCount > 0) {
      const products = await Product.find({}, "name price category").limit(5);
      console.log("Sample products:");
      products.forEach((product) => {
        console.log(
          `- ${product.name} - $${product.price} (${product.category})`
        );
      });
    }

    // Close connection
    await mongoose.connection.close();
    console.log("\nDatabase connection closed");
  } catch (error) {
    console.error("Error checking database:", error);
    await mongoose.connection.close();
  }
};

checkDatabase();


