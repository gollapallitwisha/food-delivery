# QuickDeliver Backend API

A comprehensive MERN stack backend API for a food delivery application with MVC architecture.

## 🚀 Features

- **User Authentication & Authorization**
  - JWT-based authentication
  - Role-based access control (Customer, Admin, Delivery)
  - Password hashing with bcrypt
  - User profile management

- **Product Management**
  - CRUD operations for products
  - Category-based filtering
  - Search functionality
  - Image upload support
  - Product ratings and reviews

- **Shopping Cart**
  - Add/remove items
  - Quantity management
  - Cart persistence
  - Special instructions

- **Order Management**
  - Order creation and tracking
  - Status updates
  - Delivery assignment
  - Order history
  - Rating system

- **Security Features**
  - Rate limiting
  - Input validation
  - CORS protection
  - Helmet security headers
  - Error handling

## 🛠 Tech Stack

- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: MongoDB with Mongoose ODM
- **Authentication**: JWT (JSON Web Tokens)
- **Security**: bcryptjs, helmet, cors
- **Validation**: express-validator
- **File Upload**: multer, cloudinary
- **Email**: nodemailer
- **Payments**: Stripe integration

## 📁 Project Structure

```
backend/
├── controllers/          # Business logic controllers
│   ├── authController.js
│   ├── productController.js
│   ├── orderController.js
│   ├── userController.js
│   └── cartController.js
├── middleware/          # Custom middleware
│   ├── auth.js
│   ├── validation.js
│   ├── errorHandler.js
│   └── notFound.js
├── models/              # MongoDB models
│   ├── User.js
│   ├── Product.js
│   ├── Order.js
│   └── Cart.js
├── routes/              # API routes
│   ├── authRoutes.js
│   ├── productRoutes.js
│   ├── orderRoutes.js
│   ├── userRoutes.js
│   └── cartRoutes.js
├── utils/               # Utility functions
│   └── seedData.js
├── server.js            # Main server file
├── package.json
└── README.md
```

## 🚀 Getting Started

### Prerequisites

- Node.js (v16 or higher)
- MongoDB (local or cloud)
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd backend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Environment Setup**
   ```bash
   cp env.example .env
   ```
   
   Update the `.env` file with your configuration:
   ```env
   NODE_ENV=development
   PORT=5000
   MONGODB_URI=mongodb://localhost:27017/quickdeliver
   JWT_SECRET=your_super_secret_jwt_key_here
   JWT_EXPIRE=7d
   FRONTEND_URL=http://localhost:3000
   ```

4. **Start the server**
   ```bash
   # Development
   npm run dev
   
   # Production
   npm start
   ```

## 📚 API Documentation

### Authentication Endpoints

| Method | Endpoint | Description | Access |
|--------|----------|-------------|---------|
| POST | `/api/auth/register` | Register new user | Public |
| POST | `/api/auth/login` | User login | Public |
| GET | `/api/auth/me` | Get current user | Private |
| PUT | `/api/auth/updatedetails` | Update user details | Private |
| PUT | `/api/auth/updatepassword` | Update password | Private |
| GET | `/api/auth/logout` | Logout user | Private |

### Product Endpoints

| Method | Endpoint | Description | Access |
|--------|----------|-------------|---------|
| GET | `/api/products` | Get all products | Public |
| GET | `/api/products/:id` | Get single product | Public |
| POST | `/api/products` | Create product | Admin |
| PUT | `/api/products/:id` | Update product | Admin |
| DELETE | `/api/products/:id` | Delete product | Admin |
| GET | `/api/products/categories` | Get categories | Public |
| GET | `/api/products/featured` | Get featured products | Public |

### Order Endpoints

| Method | Endpoint | Description | Access |
|--------|----------|-------------|---------|
| POST | `/api/orders` | Create order | Private |
| GET | `/api/orders/my-orders` | Get user orders | Private |
| GET | `/api/orders/:id` | Get single order | Private |
| PUT | `/api/orders/:id/status` | Update order status | Admin/Delivery |
| PUT | `/api/orders/:id/rate` | Rate order | Private |

### Cart Endpoints

| Method | Endpoint | Description | Access |
|--------|----------|-------------|---------|
| GET | `/api/cart` | Get user cart | Private |
| POST | `/api/cart/items` | Add item to cart | Private |
| PUT | `/api/cart/items/:productId` | Update cart item | Private |
| DELETE | `/api/cart/items/:productId` | Remove item from cart | Private |
| DELETE | `/api/cart` | Clear cart | Private |

## 🔐 Authentication

The API uses JWT tokens for authentication. Include the token in the Authorization header:

```javascript
headers: {
  'Authorization': 'Bearer <your-jwt-token>'
}
```

## 🛡 Security Features

- **Rate Limiting**: Prevents abuse with configurable limits
- **Input Validation**: Comprehensive request validation
- **CORS Protection**: Configurable cross-origin requests
- **Helmet**: Security headers for protection
- **Password Hashing**: bcrypt for secure password storage
- **JWT Security**: Secure token-based authentication

## 📊 Database Models

### User Model
- Personal information (name, email, phone)
- Address management
- Role-based access (customer, admin, delivery)
- Preferences and settings

### Product Model
- Product details (name, description, price)
- Category and image management
- Availability and timing
- Nutritional information
- Rating system

### Order Model
- Order items and pricing
- Delivery information
- Status tracking
- Payment details
- Rating and reviews

### Cart Model
- User cart management
- Item quantities
- Special instructions
- Session management

## 🚀 Deployment

### Environment Variables

Ensure all required environment variables are set:

```env
NODE_ENV=production
PORT=5000
MONGODB_URI=mongodb://your-mongodb-connection-string
JWT_SECRET=your-production-jwt-secret
JWT_EXPIRE=7d
FRONTEND_URL=https://your-frontend-domain.com
```

### Production Considerations

- Use a production MongoDB instance
- Set secure JWT secrets
- Configure proper CORS settings
- Enable rate limiting
- Use HTTPS in production
- Set up monitoring and logging

## 🧪 Testing

```bash
# Run tests
npm test

# Run tests with coverage
npm run test:coverage
```

## 📝 API Response Format

All API responses follow a consistent format:

```json
{
  "success": true,
  "message": "Operation successful",
  "data": { ... },
  "count": 10,
  "total": 100,
  "page": 1,
  "pages": 10
}
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 🆘 Support

For support and questions, please contact the development team or create an issue in the repository.


