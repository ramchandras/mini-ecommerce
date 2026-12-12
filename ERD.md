# Mini Ecommerce Application – Database ER Diagram

## 1. Database Overview

The Mini Ecommerce Application uses **MongoDB** as its database and **Mongoose** as its Object Data Modeling (ODM) library.

The database is organized around the following main collections:

- User
- Category
- Product
- Cart
- Order

Cart items and order items are stored as embedded documents within their respective parent documents rather than as separate MongoDB collections.

## 2. Entity Relationship Diagram

```mermaid
erDiagram
    USER {
        ObjectId _id PK
        string name
        string email UK
        string password
        string role
        boolean isActive
    }

    CATEGORY {
        ObjectId _id PK
        string name UK
        string description
        boolean isActive
    }

    PRODUCT {
        ObjectId _id PK
        string name
        string description
        number price
        ObjectId category FK
        string image
        number stock
        boolean isActive
    }

    CART {
        ObjectId _id PK
        ObjectId user FK
        array items
    }

    CART_ITEM {
        ObjectId product FK
        number quantity
        string embeddedDocument
    }

    ORDER {
        ObjectId _id PK
        ObjectId user FK
        array items
        number totalAmount
        string paymentMethod
        string status
        object shippingAddress
    }

    ORDER_ITEM {
        ObjectId product FK
        number quantity
        number price
        string embeddedDocument
    }

    USER ||--o| CART : has
    USER ||--o{ ORDER : places
    CATEGORY ||--o{ PRODUCT : contains
    CART ||--o{ CART_ITEM : embeds
    PRODUCT ||--o{ CART_ITEM : references
    ORDER ||--|{ ORDER_ITEM : embeds
    PRODUCT ||--o{ ORDER_ITEM : references
```

**Note:** `CART_ITEM` and `ORDER_ITEM` are logical representations of embedded documents. They are not separate MongoDB collections.

## 3. Collection Descriptions

### 3.1 User Collection

Stores customer and administrator account information.

| Field | Type | Description |
|---|---|---|
| `_id` | ObjectId | Unique user identifier |
| `name` | String | User's full name |
| `email` | String | Unique email address |
| `password` | String | Hashed password |
| `role` | String | Customer or admin |
| `isActive` | Boolean | Account status |

### 3.2 Category Collection

Stores product categories.

| Field | Type | Description |
|---|---|---|
| `_id` | ObjectId | Unique category identifier |
| `name` | String | Category name |
| `description` | String | Category description |
| `isActive` | Boolean | Category status |

### 3.3 Product Collection

Stores product details and inventory information.

| Field | Type | Description |
|---|---|---|
| `_id` | ObjectId | Unique product identifier |
| `name` | String | Product name |
| `description` | String | Product description |
| `price` | Number | Product price |
| `category` | ObjectId | Reference to Category |
| `image` | String | Product image URL |
| `stock` | Number | Available inventory |
| `isActive` | Boolean | Product availability status |

### 3.4 Cart Collection

Stores the shopping cart associated with a customer.

| Field | Type | Description |
|---|---|---|
| `_id` | ObjectId | Unique cart identifier |
| `user` | ObjectId | Reference to User |
| `items` | Array | Embedded cart items |

**Embedded Cart Item Structure**

| Field | Type | Description |
|---|---|---|
| `product` | ObjectId | Reference to Product |
| `quantity` | Number | Selected product quantity |

### 3.5 Order