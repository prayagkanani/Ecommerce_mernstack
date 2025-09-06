# My Cart Frontend

A modern React-based frontend for the My Cart eCommerce website with a beautiful, responsive UI.

## Features

- 🏠 **Homepage** with carousel banner, featured products, and category navigation
- 🔍 **Product Search** with filtering and sorting options
- 📱 **Responsive Design** optimized for desktop and mobile devices
- 🛒 **Shopping Cart** with localStorage persistence
- 👤 **User Authentication** (signup/login) with session management
- 📦 **Product Details** with images, descriptions, and reviews
- 💳 **Checkout Process** with shipping information form
- 📋 **Order History** with detailed order tracking
- 🎨 **Modern UI** with Tailwind CSS and smooth animations

## Technologies Used

- **React 18** - Modern React with hooks and functional components
- **React Router** - Client-side routing
- **Tailwind CSS** - Utility-first CSS framework
- **Axios** - HTTP client for API calls
- **React Icons** - Beautiful icon library
- **React Hot Toast** - Toast notifications
- **Context API** - State management

## Prerequisites

- Node.js (v14 or higher)
- npm or yarn
- Backend server running (see backend README)

## Installation

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

The application will open in your browser at `http://localhost:3000`

## Available Scripts

- `npm start` - Start development server
- `npm run build` - Build for production
- `npm test` - Run tests
- `npm run eject` - Eject from Create React App

## Project Structure

```
src/
├── components/          # Reusable UI components
│   └── Navbar.js       # Navigation component
├── contexts/            # React contexts for state management
│   ├── AuthContext.js   # Authentication state
│   └── CartContext.js   # Shopping cart state
├── pages/               # Page components
│   ├── Home.js          # Homepage
│   ├── Products.js      # Product listing
│   ├── ProductDetail.js # Product details
│   ├── Cart.js          # Shopping cart
│   ├── Checkout.js      # Checkout process
│   ├── Login.js         # User login
│   ├── Signup.js        # User registration
│   └── Orders.js        # Order history
├── App.js               # Main application component
├── index.js             # Application entry point
└── App.css              # Global styles
```

## Features Overview

### Homepage
- Hero carousel with promotional banners
- Category navigation grid
- Featured products showcase
- Responsive design for all devices

### Product Management
- Product grid with filtering and sorting
- Category-based product browsing
- Search functionality
- Pagination support

### Shopping Cart
- Add/remove products
- Quantity management
- Local storage persistence
- Real-time total calculation

### User Authentication
- User registration and login
- Session-based authentication
- Protected routes
- User profile management

### Checkout Process
- Shipping information form
- Order summary
- Form validation
- Order placement

### Order Management
- Order history tracking
- Order status updates
- Detailed order information
- Reorder functionality

## Styling

The application uses Tailwind CSS for styling with:
- Custom color palette
- Responsive design utilities
- Smooth animations and transitions
- Modern UI components
- Hover effects and interactions

## API Integration

The frontend communicates with the backend through:
- RESTful API endpoints
- Session-based authentication
- Error handling and user feedback
- Loading states and spinners

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Performance Features

- Lazy loading of components
- Optimized images
- Efficient state management
- Minimal bundle size
- Fast page transitions

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is licensed under the MIT License.
