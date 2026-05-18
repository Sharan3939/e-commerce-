# E-Commerce Application - Complete Setup & Running Instructions

## Project Overview
This is a full-stack MERN (MongoDB, Express, React, Node.js) e-commerce application with:
- User authentication & registration
- Product catalog with search & filtering
- Shopping cart & checkout
- Order management & tracking
- Admin dashboard with product & order management
- Role-based access control (Admin/User)
- Responsive UI with Tailwind CSS

## Prerequisites
- Node.js (v14+) and npm
- MongoDB (local or Atlas cloud)
- Git

## Project Structure
```
mern-amazon-flipkart/
├── backend/                 # Express API server
│   ├── models/             # MongoDB schemas
│   ├── routes/             # API endpoints
│   ├── middleware/         # Auth & error handling
│   ├── server.js           # Main server file
│   ├── seed.js             # Database seeding
│   └── package.json
├── frontend/               # React application
│   ├── src/
│   │   ├── pages/         # Page components
│   │   ├── components/    # Reusable components
│   │   ├── redux/         # State management
│   │   ├── services/      # API services
│   │   ├── App.jsx        # Main app component
│   │   └── main.jsx       # Entry point
│   └── package.json
└── package.json            # Root monorepo config
```

## Setup Instructions

### 1. Clone/Initialize Project
```bash
cd "c:\Users\chedu\OneDrive\Desktop\e commerce\mern-amazon-flipkart"
```

### 2. Install Dependencies
```bash
# Install root dependencies
npm install

# Install frontend and backend dependencies
npm --workspace frontend install
npm --workspace backend install
```

### 3. Environment Configuration

#### Backend (.env)
```bash
PORT=5000
MONGODB_URI=mongodb://localhost:27017/ecommerce
JWT_SECRET=your_jwt_secret_key_change_in_production
JWT_EXPIRE=7d
BCRYPT_ROUNDS=10
NODE_ENV=development
```

#### Frontend (.env.local)
```bash
VITE_API_URL=http://localhost:5000/api
```

### 4. Database Setup

#### Option A: Local MongoDB
```bash
# Make sure MongoDB is running on localhost:27017
```

#### Option B: MongoDB Atlas (Cloud)
1. Create account at https://www.mongodb.com/cloud/atlas
2. Create a cluster and get connection string
3. Update MONGODB_URI in backend/.env

### 5. Seed Database
```bash
cd backend
npm run seed
```

This creates:
- 2 test users (admin@example.com, user@example.com)
- 12 sample products

### 6. Start Development Servers

#### Option A: Run both frontend and backend together
```bash
npm run dev
```

#### Option B: Run separately
```bash
# Terminal 1 - Backend
npm --workspace backend run dev

# Terminal 2 - Frontend
npm --workspace frontend run dev
```

## URLs & Access

### Frontend
- **URL:** http://localhost:5173
- **Home Page:** Product catalog with search & filtering
- **Cart:** http://localhost:5173/cart
- **Checkout:** http://localhost:5173/checkout
- **Orders:** http://localhost:5173/orders
- **Admin:** http://localhost:5173/admin/dashboard

### Backend
- **API:** http://localhost:5000/api
- **Health Check:** http://localhost:5000/api/health

## Test Accounts

### Regular User
- **Email:** user@example.com
- **Password:** user123
- **Capabilities:** Browse products, cart, checkout, view orders

### Admin User
- **Email:** admin@example.com
- **Password:** admin123
- **Capabilities:** All user features + manage products, orders, view analytics

## Key Features

### 1. Product Management
- Browse products by category
- Search functionality
- Sort & filter
- View detailed product information
- Stock availability

### 2. Shopping Cart
- Add/remove products
- Update quantities
- Persistent cart (stored in Redux + backend)
- Real-time price calculation

### 3. Checkout
- Shipping address form
- Payment method selection
- Order confirmation
- Order history

### 4. Admin Dashboard
- Dashboard with statistics
- Product CRUD operations
- Order status management
- User management
- Real-time analytics

### 5. Authentication
- User registration with validation
- Secure login with JWT tokens
- Password encryption with bcryptjs
- Protected routes based on user role
- Token persistence

### 6. User Experience
- Responsive design (mobile, tablet, desktop)
- Toast notifications for user feedback
- Loading states
- Error handling
- Smooth navigation

## API Endpoints

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `GET /api/auth/me` - Get current user
- `PUT /api/auth/profile` - Update profile

### Products
- `GET /api/products` - Get all products (with filters)
- `GET /api/products/:id` - Get product by ID
- `GET /api/products/categories/list` - Get all categories

### Cart
- `GET /api/cart` - Get user cart
- `POST /api/cart/add` - Add product to cart
- `PUT /api/cart/update/:productId` - Update cart item
- `DELETE /api/cart/remove/:productId` - Remove from cart
- `DELETE /api/cart/clear` - Clear entire cart

### Orders
- `GET /api/orders` - Get user orders
- `GET /api/orders/:id` - Get order by ID
- `POST /api/orders/create` - Create new order

### Admin
- `POST /api/admin/products` - Create product (admin only)
- `GET /api/admin/products` - Get all products (admin)
- `PUT /api/admin/products/:id` - Update product (admin)
- `DELETE /api/admin/products/:id` - Delete product (admin)
- `GET /api/admin/orders` - Get all orders (admin)
- `PUT /api/admin/orders/:id` - Update order status (admin)
- `GET /api/admin/dashboard/stats` - Get dashboard stats (admin)
- `GET /api/admin/users` - Get all users (admin)

## Troubleshooting

### MongoDB Connection Error
```
Solution: Ensure MongoDB is running
- Local: mongod command should be active
- Atlas: Check connection string in .env
```

### Port Already in Use
```
Solution: Change port in backend/.env
- Default: 5000
```

### Frontend Can't Connect to Backend
```
Solution: Check API URL in frontend services
- Ensure backend is running on port 5000
- Check CORS configuration
```

### Authentication Errors
```
Solution: Clear localStorage and login again
- Open DevTools > Application > Storage > Clear All
- Re-login with test credentials
```

## Build for Production

### Frontend Build
```bash
npm --workspace frontend run build
```
Output: `frontend/dist/`

### Backend
No build needed for Node.js backend, deploy as is

## Technologies Used

### Frontend
- React 19
- Vite
- Redux Toolkit (state management)
- React Router (routing)
- Axios (HTTP client)
- Tailwind CSS (styling)
- Lucide React (icons)
- React Hot Toast (notifications)

### Backend
- Node.js & Express
- MongoDB & Mongoose
- JWT (authentication)
- bcryptjs (password hashing)
- CORS (cross-origin requests)

## Performance Tips

1. **Images:** Consider optimizing product images
2. **Caching:** Implement Redis for cart persistence
3. **Pagination:** Already implemented for products & orders
4. **Lazy Loading:** Frontend routes are already optimized
5. **Database Indexing:** Add indexes for frequently queried fields

## Security Considerations

1. ✅ Password hashing with bcryptjs
2. ✅ JWT token-based authentication
3. ✅ Role-based access control
4. ✅ CORS protection
5. ⚠️ TODO: Add rate limiting for API
6. ⚠️ TODO: Implement HTTPS in production
7. ⚠️ TODO: Add input validation & sanitization
8. ⚠️ TODO: Implement payment gateway integration

## Future Enhancements

1. **Payment Gateway** - Stripe/PayPal integration
2. **Email Notifications** - Order confirmations & status updates
3. **Product Reviews & Ratings** - User feedback system
4. **Wishlist** - Save favorite products
5. **Advanced Search** - Full-text search capabilities
6. **Analytics** - Detailed sales & user analytics
7. **Recommendations** - ML-based product suggestions
8. **Multi-language Support** - i18n implementation

## Support & Documentation

For issues or questions:
1. Check console errors in browser DevTools
2. Check server logs in terminal
3. Verify MongoDB connection
4. Review API endpoint documentation above
5. Check Redux state in Redux DevTools

## License
MIT

## Contact
For more information about this project, refer to the README in each workspace folder.
