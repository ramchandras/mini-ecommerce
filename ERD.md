# Mini Ecommerce Application – Database ER Diagram

## Database Overview

The application uses MongoDB with Mongoose. The following entities represent the main collections and their relationships.

## ER Diagram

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
    }

    CART_ITEM {
        ObjectId product FK
        number quantity
    }

    ORDER {
        ObjectId _id PK
        ObjectId user FK
        number totalAmount
        string paymentMethod
        string status
        string shippingAddress
    }

    ORDER_ITEM {
        ObjectId product FK
        number quantity
        number price
    }

    USER ||--o| CART : has
    USER ||--o{ ORDER : places
    CATEGORY ||--o{ PRODUCT : contains
    PRODUCT ||--o{ CART_ITEM : added_to
    PRODUCT ||--o{ ORDER_ITEM : purchased_as
    CART ||--o{ CART_ITEM : contains
    ORDER ||--|{ ORDER_ITEM : contains
```

## Entity Relationships

1. **User – Cart:** A user has a shopping cart.
2. **User – Order:** A user can place multiple orders.
3. **Category – Product:** A category can contain multiple products.
4. **Cart – Cart Items:** A cart contains product references and quantities.
5. **Order – Order Items:** An order stores purchased product references, quantities, and prices.

## Notes

- MongoDB uses ObjectId references between collections.
- Cart items are stored as embedded items in the Cart document.
- Order items are embedded in the Order document and retain the purchase price.
- Passwords are stored as hashed values.
- Order status supports pending, confirmed, shipped, delivered, and cancelled.
- Payment method currently supports Cash on Delivery (COD).