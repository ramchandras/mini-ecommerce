# Mini Ecommerce Application

A full-stack mini ecommerce application where customers can browse products, manage their shopping cart, place orders, and track order status. Administrators can manage products, inventory, and customer orders.

## Features

### Customer
- Customer registration and login using JWT authentication.
- Browse and search products.
- View product details, prices, and availability.
- Add products to cart and update quantities.
- Remove items from cart.
- Place orders using Cash on Delivery.
- View order history and order status.
- Receive welcome and order-related email notifications.

### Admin
- Secure admin authentication.
- Dashboard with sales and order statistics.
- Add, edit, and delete products.
- Manage product stock.
- View all customer orders.
- Update order status.
- Send email notifications when order status changes.

## Technology Stack

**Frontend**
- React
- Vite
- Tailwind CSS
- React Router
- Axios
- Lucide React

**Backend**
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT Authentication
- bcryptjs
- Nodemailer

**Tools and Deployment**
- Git and GitHub
- GitHub Actions
- Vercel (Frontend)
- Render (Backend)
- MongoDB Atlas (Database)

## Project Structure

```text
mini-ecommerce/
├── frontend/
│   └── src/
│       ├── components/
│       ├── context/
│       ├── layout/
│       ├── pages/
│       ├── services/
│       ├── App.jsx
│       └── index.css
│
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── services/
│   ├── .env
│   └── server.js
│
└── README.md
```

## Getting Started

### Prerequisites
- Node.js and npm
- MongoDB Atlas account
- Git

### 1. Clone the repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd mini-ecommerce
```

### 2. Configure the backend

```bash
cd backend
npm install
```

Create a `.env` file inside the backend folder:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret

ADMIN_NAME=Admin
ADMIN_EMAIL=your_admin_email
ADMIN_PASSWORD=your_admin_password

EMAIL_USER=your_email
EMAIL_PASS=your_email_app_password
```

Start the backend:

```bash
npm run dev
```

Backend URL: `http://localhost:5000`

### 3. Configure the frontend

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Frontend URL: `http://localhost:5173`

## API Routes

| Module | Method | Endpoint |
|---|---|---|
| Register | POST | `/api/auth/register` |
| Login | POST | `/api/auth/login` |
| Products | GET | `/api/products` |
| Product Details | GET | `/api/products/:id` |
| Add Product | POST | `/api/products` |
| Update Product | PUT | `/api/products/:id` |
| Delete Product | DELETE | `/api/products/:id` |
| Get Cart | GET | `/api/cart` |
| Add to Cart | POST | `/api/cart` |
| Update Cart Item | PUT | `/api/cart/:itemId` |
| Remove Cart Item | DELETE | `/api/cart/:itemId` |
| Place Order | POST | `/api/orders` |
| My Orders | GET | `/api/orders/my-orders` |
| All Orders | GET | `/api/orders/admin/all` |
| Update Order Status | PUT | `/api/orders/admin/:id/status` |
| Admin Dashboard | GET | `/api/admin/dashboard` |

Protected endpoints require a JWT access token in the Authorization header:

```text
Authorization: Bearer YOUR_TOKEN
```

Admin endpoints require an authenticated admin account.

## Environment Variables and Security

- Never commit `.env` files or credentials to GitHub.
- Configure production environment variables in the hosting platform.
- Use strong JWT secrets and database credentials.
- Keep email app passwords private.

## Deployment

- **Frontend:** Add your Vercel URL here.
- **Backend API:** Add your Render URL here.
- **Database:** MongoDB Atlas.

## Project Deliverables

- GitHub repository
- Deployed frontend and backend
- Database schema / ER diagram
- API documentation
- GitHub Actions CI/CD workflow

## Author

Full Stack Developer