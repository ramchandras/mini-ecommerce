# Mini Ecommerce Application – API Documentation

## Base URL

Local development:

`http://localhost:5000/api`

## Authentication

The application uses JWT authentication.

For protected endpoints, include this header:

```http
Authorization: Bearer YOUR_JWT_TOKEN
```

Admin-only endpoints require a valid JWT belonging to an admin user.

---

## 1. Authentication APIs

### Register Customer

- **Method:** POST
- **Endpoint:** `/auth/register`
- **Authentication:** Not required

Request body:

```json
{
  "name": "Test Customer",
  "email": "customer@example.com",
  "password": "Customer@123"
}
```

### Login

- **Method:** POST
- **Endpoint:** `/auth/login`
- **Authentication:** Not required

Request body:

```json
{
  "email": "customer@example.com",
  "password": "Customer@123"
}
```

---

## 2. Product APIs

### Get All Products

- **Method:** GET
- **Endpoint:** `/products`
- **Authentication:** Not required

Supported query parameters:

- `search` – Search products.
- `category` – Filter by category.
- `minPrice` – Minimum price.
- `maxPrice` – Maximum price.
- `page` – Page number.
- `limit` – Number of products per page.

Example:

`GET /products?search=headphones&page=1&limit=10`

### Get Product by ID

- **Method:** GET
- **Endpoint:** `/products/:id`
- **Authentication:** Not required

### Create Product

- **Method:** POST
- **Endpoint:** `/products`
- **Authentication:** Admin required

Request body:

```json
{
  "name": "Wireless Headphones",
  "description": "Bluetooth wireless headphones",
  "price": 2199,
  "category": "CATEGORY_OBJECT_ID",
  "image": "https://example.com/image.jpg",
  "stock": 50
}
```

### Update Product

- **Method:** PUT
- **Endpoint:** `/products/:id`
- **Authentication:** Admin required

### Delete Product

- **Method:** DELETE
- **Endpoint:** `/products/:id`
- **Authentication:** Admin required

---

## 3. Shopping Cart APIs

All cart endpoints require customer authentication.

| Method | Endpoint | Description |
|---|---|---|
| POST | `/cart` | Add product to cart |
| GET | `/cart` | Get current user's cart |
| PUT | `/cart/:itemId` | Update cart item quantity |
| DELETE | `/cart/:itemId` | Remove an item |
| DELETE | `/cart` | Clear the cart |

Add to cart request:

```json
{
  "productId": "PRODUCT_OBJECT_ID",
  "quantity": 1
}
```

Update quantity request:

```json
{
  "quantity": 2
}
```

---

## 4. Order APIs

### Place Order

- **Method:** POST
- **Endpoint:** `/orders`
- **Authentication:** Customer required

Request body:

```json
{
  "shippingAddress": {
    "fullName": "Test Customer",
    "phone": "9876543210",
    "address": "123 Main Street",
    "city": "Pune",
    "state": "Maharashtra",
    "postalCode": "411001"
  },
  "paymentMethod": "COD"
}
```

The backend validates stock, calculates the total using database prices, creates the order, and clears the cart.

### Get My Orders

- **Method:** GET
- **Endpoint:** `/orders/my-orders`
- **Authentication:** Customer required

### Get All Orders

- **Method:** GET
- **Endpoint:** `/orders/admin/all`
- **Authentication:** Admin required

### Update Order Status

- **Method:** PUT
- **Endpoint:** `/orders/admin/:id/status`
- **Authentication:** Admin required

Request body:

```json
{
  "status": "shipped"
}
```

Supported statuses:

- `pending`
- `confirmed`
- `shipped`
- `delivered`
- `cancelled`

---

## 5. Admin APIs

All admin endpoints require admin authentication.

### Dashboard Statistics

- **Method:** GET
- **Endpoint:** `/admin/dashboard`

Returns dashboard statistics such as product count, customer count, order count, revenue, pending orders, and low-stock products.

### Recent Orders

- **Method:** GET
- **Endpoint:** `/admin/recent-orders`

Returns recent order information for the admin dashboard.

---

## 6. Email Notifications

The application uses Nodemailer with SMTP to send:

- Welcome email after customer registration.
- Order confirmation email after successful order placement.
- Order status update email when an administrator changes an order's status.

---

## 7. Error Handling

The API returns appropriate HTTP status codes.

| Status Code | Meaning |
|---|---|
| 200 | Request successful |
| 201 | Resource created |
| 400 | Invalid request |
| 401 | Authentication required or invalid |
| 403 | Access forbidden |
| 404 | Resource not found |
| 500 | Internal server error |

## 8. Security

- Passwords are hashed using bcrypt.
- JWT is used for authentication.
- Admin routes are protected by role-based authorization.
- Product prices and stock are validated by the backend.
- Order totals are calculated using database prices.
- Environment variables are used for sensitive configuration.