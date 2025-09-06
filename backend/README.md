# My Cart Backend

A Node.js/Express backend for the My Cart eCommerce website with MongoDB integration.

## Features

- User authentication (signup/login) with bcrypt password hashing
- Session-based authentication (no JWT required)
- Product management with categories and search
- Order processing and management
- RESTful API endpoints
- MongoDB integration with Mongoose

## Prerequisites

- Node.js (v14 or higher)
- MongoDB (local installation or MongoDB Atlas)
- npm or yarn

## Installation

1. Clone the repository and navigate to the backend folder:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file in the root directory:
```env
MONGODB_URI=mongodb://localhost:27017/mycart
PORT=5000
SESSION_SECRET=mycart-secret-key-2024
```

4. Start MongoDB service on your machine

5. Run the seed script to populate the database:
```bash
node seed.js
```

6. Start the development server:
```bash
npm run dev
```

The server will start on `http://localhost:5000`

## API Endpoints

### Authentication
- `POST /api/auth/signup` - User registration
- `POST /api/auth/login` - User login
- `POST /api/auth/logout` - User logout
- `GET /api/auth/me` - Get current user

### Products
- `GET /api/products` - Get all products with filtering and pagination
- `GET /api/products/:id` - Get product by ID
- `GET /api/products/category/:category` - Get products by category
- `GET /api/products/search/:query` - Search products

### Orders
- `POST /api/orders` - Place new order
- `GET /api/orders/my-orders` - Get user orders
- `GET /api/orders/:id` - Get order by ID
- `PATCH /api/orders/:id/status` - Update order status

## Database Models

### User
- username (unique)
- email (unique)
- password (hashed)

### Product
- name
- price
- category
- image
- description
- stock
- rating
- reviews

### Order
- user (reference)
- products array
- totalAmount
- shippingAddress
- phoneNumber
- status
- paymentStatus

## Environment Variables

- `MONGODB_URI` - MongoDB connection string
- `PORT` - Server port (default: 5000)
- `SESSION_SECRET` - Secret key for session encryption

## Scripts

- `npm start` - Start production server
- `npm run dev` - Start development server with nodemon
- `node seed.js` - Seed database with sample products
