# Mini Ecommerce Application – API Documentation

## 1. Overview

The Mini Ecommerce Application provides REST APIs for customer authentication, product management, shopping cart operations, order processing, and administrator functionality.

The backend is built using Node.js, Express.js, MongoDB, and Mongoose. JWT authentication is used to protect customer and administrator routes.

## 2. Base URLs

**Local Development**

```text
http://localhost:5000/api
```

**Production**

```text
https://mini-ecommerce-pdff.onrender.com/api
```

All endpoints listed below are relative to the `/api` base path.

## 3. Authentication

The application uses JSON Web Token (JWT) authentication.

For protected endpoints, include the following HTTP header:

```http
Authorization: Bearer YOUR_JWT_TOKEN
```

### Access Levels

| User Type | Access |
|---|---|
| Public | Registration, login, product browsing |
| Customer | Cart operations and personal orders |
| Admin | Product management, all orders, dashboard |

Administrator endpoints require a valid JWT belonging to an administrator account.

## 4. Authentication APIs

### 4.1 Register Customer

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

Description:
- Creates a new customer account.
- Passwords are hashed before storage.
- A welcome email is sent after successful registration.
- A successful registration returns an authentication token and user information.

Possible responses:
- `201 Created` – Registration successful.
- `400 Bad Request` – Invalid registration details.
- `409 Conflict` – Email address already registered.

### 4.2 Customer Login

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

Description:
- Validates customer credentials.
- Returns a JWT token and user information after successful authentication.

Possible responses:
- `200 OK` – Login successful.
- `400 Bad Request` – Invalid request.
- `401 Unauthorized` – Invalid credentials.

## 5. Product APIs

Product browsing is publicly accessible. Product creation, updating, and deletion require administrator authentication.

### 5.1 Get All Products

- **Method:** GET
- **Endpoint:** `/products`
- **Authentication:** Not required

Supported query parameters (as implemented):

| Parameter | Description |
|---|---|
| `search` | Search products |
| `category` | Filter by category |
| `minPrice` | Minimum price |
| `maxPrice` | Maximum price |
| `page` | Page number |
| `limit` | Number of products per page |

Example:

```http
GET /products?search=headphones&page=1&limit=10
```

### 5.2 Get Product by ID

- **Method:** GET
- **Endpoint:** `/products/:id`
- **Authentication:** Not required

Example:

```http
GET /products/PRODUCT_OBJECT_ID
```

### 5.3 Create Product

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

### 5.4 Update Product

- **Method:** PUT
- **Endpoint:** `/products/:id`
- **Authentication:** Admin required

Updates the selected product's information, price, category, image, or stock according to the supported fields.

### 5.5 Delete Product

- **Method:** DELETE
- **Endpoint:** `/products/:id`
- **Authentication:** Admin required

Deletes or deactivates the selected product according to the backend implementation.

## 6. Shopping Cart APIs

All shopping cart endpoints require customer authentication.

| Method | Endpoint | Description |
|---|---|---|
| GET | `/cart` | Retrieve current user's cart |
| POST | `/cart` | Add a product to cart |
| PUT | `/cart/:itemId` | Update cart item quantity |
| DELETE | `/cart/:itemId` | Remove an item from cart |
| DELETE | `/cart` | Clear the cart |

### 6.1 Add Product to Cart

- **Method:** POST
- **Endpoint:** `/cart`

Request body:

```json
{
  "productId": "PRODUCT_OBJECT_ID",
  "quantity": 1
}
```

### 6.2 Update Cart Quantity

- **Method:** PUT
- **Endpoint:** `/cart/:itemId`

Request body:

```json
{
  "quantity": 2
}
```

### 6.3 Get Cart

- **Method:** GET
- **Endpoint:** `/cart`

Returns the authenticated customer's cart and associated product information.

### 6.4 Remove Cart Item

- **Method:** DELETE
- **Endpoint:** `/cart/:itemId`

Removes the selected item from the customer's cart.

### 6.5 Clear Cart

- **Method:** DELETE
- **Endpoint:** `/cart`

Removes all items from the customer's cart.

## 7. Order APIs

Order endpoints support customer order placement, order history, and administrator order management.

### 7.1 Place Order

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

Description:

1. Validates the customer's cart.
2. Checks product availability and stock.
3. Calculates order totals using database product prices.
4. Creates the order.
5. Updates inventory as implemented by the backend.
6. Clears the customer's cart after successful order placement.
7. Sends an order confirmation email.

Payment method supported:

- Cash on Delivery (COD).

### 7.2 Get My Orders

- **Method:** GET
- **Endpoint:** `/orders/my-orders`
- **Authentication:** Customer required

Returns the authenticated customer's order history.

### 7.3 Get All Orders

- **Method:** GET
- **Endpoint:** `/orders/admin/all`
- **Authentication:** Admin required

Returns customer orders for administrator management.

### 7.4 Update Order Status

- **Method:** PUT
- **Endpoint:** `/orders/admin/:id/status`
- **Authentication:** Admin required

Request body:

```json
{
  "status": "shipped"
}
```

Supported order statuses:

- `pending`
- `confirmed`
- `shipped`
- `delivered`
- `cancelled`

When the administrator updates an order status, an email notification is sent to the customer.

## 8. Admin APIs

All administrator endpoints require administrator authentication.

### 8.1 Dashboard Statistics

- **Method:** GET
- **Endpoint:** `/admin/dashboard`
- **Authentication:** Admin required

Returns dashboard information such as:

- Total products.
- Total customers.
- Total orders.
- Revenue statistics.
- Pending orders.
- Low-stock products.

### 8.2 Recent Orders

- **Method:** GET
- **Endpoint:** `/admin/recent-orders`
- **Authentication:** Admin required

Returns recent order information displayed on the administrator dashboard.

## 9. Email Notifications

The application uses Nodemailer with SMTP configuration for transactional email notifications.

The following notifications are supported:

| Event | Notification |
|---|---|
| Customer registration | Welcome email |
| Successful order placement | Order confirmation email |
| Order status update | Order status notification |

Email credentials are configured using backend environment variables.

## 10. HTTP Status Codes and Error Handling

The API uses standard HTTP response status codes.

| Status Code | Meaning |
|---|---|
| 200 | Request successful |
| 201 | Resource created successfully |
| 400 | Invalid request or validation error |
| 401 | Authentication required or invalid credentials/token |
| 403 | Access forbidden |
| 404 | Requested resource not found |
| 409 | Resource conflict, such as duplicate email |
| 500 | Internal server error |

Error