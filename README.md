# My Cart - MERN Stack eCommerce Website

A full-stack eCommerce website built with the MERN stack (MongoDB, Express, React, Node.js) featuring a modern, responsive UI similar to popular eCommerce platforms.

## 🚀 Features

### Frontend (React + Tailwind CSS)
- **Homepage** with carousel banner, featured products, and category navigation
- **Product Listing** with filtering, sorting, and pagination
- **Product Details** with images, descriptions, and reviews
- **Shopping Cart** with localStorage persistence
- **User Authentication** (signup/login) with session management
- **Checkout Process** with shipping information form
- **Order History** with detailed tracking
- **Responsive Design** optimized for all devices
- **Modern UI** with smooth animations and hover effects

### Backend (Node.js + Express)
- **RESTful API** with proper error handling
- **Session-based Authentication** (no JWT required)
- **MongoDB Integration** with Mongoose ODM
- **Product Management** with categories and search
- **Order Processing** and management
- **User Management** with bcrypt password hashing
- **File Upload** support for product images

### Database (MongoDB)
- **User Model** - Username, email, password (hashed)
- **Product Model** - Name, price, category, image, description, stock, rating
- **Order Model** - User reference, products array, shipping details, status

## 🛠️ Tech Stack

- **Frontend**: React 18, React Router, Tailwind CSS, Axios, React Icons
- **Backend**: Node.js, Express.js, Mongoose, bcryptjs, express-session
- **Database**: MongoDB
- **Authentication**: Session-based (no JWT)
- **Styling**: Tailwind CSS with custom components
- **State Management**: React Context API

## 📁 Project Structure

```
mycart/
├── backend/                 # Node.js/Express backend
│   ├── models/             # MongoDB models
│   ├── routes/             # API routes
│   ├── server.js           # Main server file
│   ├── seed.js             # Database seeding script
│   ├── package.json        # Backend dependencies
│   └── README.md           # Backend documentation
├── frontend/                # React frontend
│   ├── public/             # Static files
│   ├── src/                # Source code
│   │   ├── components/     # Reusable components
│   │   ├── contexts/       # React contexts
│   │   ├── pages/          # Page components
│   │   ├── App.js          # Main app component
│   │   └── index.js        # Entry point
│   ├── package.json        # Frontend dependencies
│   └── README.md           # Frontend documentation
└── README.md               # Project overview
```

## 🚀 Quick Start

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local installation or MongoDB Atlas)
- npm or yarn

### Backend Setup

1. **Navigate to backend directory:**
```bash
cd backend
```

2. **Install dependencies:**
```bash
npm install
```

3. **Create environment file:**
```bash
# Create .env file with:
MONGODB_URI=mongodb://localhost:27017/mycart
PORT=5000
SESSION_SECRET=mycart-secret-key-2024
```

4. **Start MongoDB service**

5. **Seed the database:**
```bash
node seed.js
```

6. **Start the server:**
```bash
npm run dev
```

Backend will run on `http://localhost:5000`

### Frontend Setup

1. **Navigate to frontend directory:**
```bash
cd frontend
```

2. **Install dependencies:**
```bash
npm install
```

3. **Start the development server:**
```bash
npm start
```

Frontend will run on `http://localhost:3000`

## 📱 Features in Detail

### User Experience
- **Intuitive Navigation** with category dropdowns
- **Search Functionality** across all products
- **Responsive Design** for mobile and desktop
- **Smooth Animations** and hover effects
- **Toast Notifications** for user feedback

### Shopping Experience
- **Product Browsing** by category or search
- **Detailed Product Views** with images and descriptions
- **Shopping Cart** with quantity management
- **Secure Checkout** with form validation
- **Order Tracking** with status updates

### Admin Features
- **Product Management** (add, edit, delete)
- **Order Management** with status updates
- **User Management** and authentication
- **Database Seeding** with sample data

## 🔒 Security Features

- **Password Hashing** with bcrypt
- **Session Management** with secure cookies
- **Input Validation** on both frontend and backend
- **Protected Routes** for authenticated users
- **CSRF Protection** through session tokens

## 🌟 Key Benefits

- **No External Dependencies** - No JWT, OTP, or API keys required
- **Simple Authentication** - Session-based auth for easy learning
- **Modern UI/UX** - Beautiful, responsive design
- **Scalable Architecture** - Clean separation of concerns
- **Easy to Deploy** - Simple setup and configuration
- **Learning Friendly** - Perfect for MERN stack beginners

## 🚀 Deployment

### Backend Deployment
- Deploy to Heroku, Railway, or any Node.js hosting
- Set environment variables for production
- Use MongoDB Atlas for cloud database

### Frontend Deployment
- Build the project: `npm run build`
- Deploy to Netlify, Vercel, or any static hosting
- Update API endpoints for production

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📝 License

This project is licensed under the MIT License.

## 🙏 Acknowledgments

- Built for educational purposes
- Inspired by popular eCommerce platforms
- Uses modern web development best practices
- Designed for easy learning and customization

## 📞 Support

For questions or support, please open an issue in the repository.

---

**Happy Shopping! 🛒✨**
