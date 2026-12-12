# Mini Ecommerce Application

A full-stack ecommerce application built with React, Node.js, Express, and MongoDB. The platform allows customers to browse products, manage shopping carts, place Cash on Delivery (COD) orders, and track order status. Administrators can manage products, inventory, and customer orders through a dedicated admin dashboard.

## Live Demo

- **Frontend:** https://mini-ecommerce-seven-virid.vercel.app/
- **Backend API:** https://mini-ecommerce-pdff.onrender.com
- **GitHub Repository:** https://github.com/ramchandras/mini-ecommerce
- **Database:** MongoDB Atlas

## Features

### Customer Features
- Customer registration and login using JWT authentication.
- Browse, search, and view products.
- View product details, prices, and availability.
- Add products to cart and update quantities.
- Remove items from the shopping cart.
- Place orders using Cash on Delivery (COD).
- View order history and track order status.
- Receive welcome and order-related email notifications.

### Admin Features
- Secure administrator authentication.
- Dashboard displaying sales and order statistics.
- Add, edit, and delete products.
- Manage product inventory and stock.
- View and manage customer orders.
- Update order status.
- Send email notifications when order status changes.

## Technology Stack

### Frontend
- React
- Vite
- Tailwind CSS
- React Router
- Axios
- Lucide React

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT Authentication
- bcryptjs
- Nodemailer

### Tools and Deployment
- Git and GitHub
- GitHub Actions
- Vercel – Frontend Hosting
- Render – Backend Hosting
- MongoDB Atlas – Database Hosting

## Project Structure

```text
mini-ecommerce/
├── frontend/
│   ├── public/
│   └── src/
│       ├── assets/
│       ├── components/
│       ├── context/
│       ├── layout/
│       ├── pages/
│       ├── services/
│       ├── App.jsx
│       └── main.jsx
│
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── services/
│   ├── .env.example
│   └── server.js
│
├── README.md
├── ERD.md
└── API_DOCUMENTATION.md
```

## Getting Started

### Prerequisites
- Node.js and npm
- MongoDB Atlas account
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/ramchandras/mini-ecommerce.git
cd mini-ecommerce
```

### 2. Backend Setup

Navigate to the backend directory:

```bash
cd backend
npm install
```

Create a `.env` file inside the backend directory and configure the following variables:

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

Start the backend development server:

```bash
npm run dev
```

Backend local URL: `http://localhost:5000`

### 3. Frontend Setup

Open another terminal and navigate to the frontend directory:

```bash
cd frontend
npm install
```

Create a `.env.local` file inside the frontend directory:

```env
VITE_API_URL=http://localhost:5000/api
```

Start the frontend development server:

```bash
npm run dev
```

Frontend local URL: `http://localhost:5173`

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

### Authentication

Protected API endpoints require a JWT access token in the Authorization header:

```http
Authorization: Bearer YOUR_TOKEN
```

Admin endpoints require an authenticated administrator account.

## Deployment Configuration

### Frontend – Vercel
- Root Directory: `frontend`
- Framework Preset: Vite
- Build Command: `npm run build`
- Output Directory: `dist`
- Environment Variable:

```env
VITE_API_URL=https://mini-ecommerce-pdff.onrender.com/api
```

### Backend – Render
- Root Directory: `backend`
- Build Command: `npm install`
- Start Command: `npm start`
- Configure backend environment variables in the Render dashboard.

### Database – MongoDB Atlas
- Hosted MongoDB database.
- Backend connection configured using `MONGO_URI`.

## Environment Variables and Security

- Never commit `.env` or `.env.local` files to GitHub.
- Configure production environment variables through the hosting platforms.
- Use strong JWT secrets and database credentials.
- Keep email app passwords and authentication tokens private.
- Restrict database permissions and network access appropriately.

## Project Deliverables

- Full-stack ecommerce application.
- GitHub source code repository.
- Deployed frontend and backend.
- MongoDB database integration.
- Database schema and ER diagram.
- API documentation.
- GitHub Actions CI workflow.

## Author

**Ramchandra Sharma**  
Full Stack Developer