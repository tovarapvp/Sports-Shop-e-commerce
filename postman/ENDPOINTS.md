# E-commerce Microservices API

This document provides an overview of the API endpoints for the E-commerce application, including details on user management, product catalog, and order processing.

## User Management

Endpoints for user registration, login, and profile management.

### Register a New User

- **POST** `/api/auth/register`

  Registers a new user in the system.

  **Request Body:**
  ```json
  {
      "firstName": "Alberto",
      "lastName": "Tovar",
      "email": "alberto.tovar@example.com",
      "password": "password123",
      "address": "123 Main St, Anytown, USA",
      "dateOfBirth": "1990-01-15"
  }
  ```

  **Response Body:**
  ```json
  {
      "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  }
  ```

### Login and Get JWT

- **POST** `/api/auth/login`

  Authenticates a user and returns a JWT for session management.

  **Request Body:**
  ```json
  {
      "email": "alberto.tovar@example.com",
      "password": "password123"
  }
  ```

  **Response Body:**
  ```json
  {
      "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  }
  ```

### Get User Profile

- **GET** `/api/customers/me`

  Retrieves the profile of the currently authenticated user.

  **Authentication:** Bearer Token

  **Response Body:**
  ```json
  {
      "id": 1,
      "firstName": "Alberto",
      "lastName": "Tovar",
      "email": "alberto.tovar@example.com",
      "address": "123 Main St, Anytown, USA",
       "dateOfBirth": [
        1990,
        1,
        16
    ]
  }
  ```

### Update User Profile

- **PUT** `/api/customers/me`

  Updates the profile of the currently authenticated user.

  **Authentication:** Bearer Token

  **Request Body:**
  ```json
  {
      "firstName": "Alberto",
      "lastName": "Tovar Updated",
      "address": "456 New Address Ave",
      "dateOfBirth": "1990-01-16"
  }
  ```

  **Response Body:**
  ```json
  {
      "id": 1,
      "firstName": "Alberto",
      "lastName": "Tovar Updated",
      "email": "alberto.tovar@example.com",
      "address": "456 New Address Ave",
        "dateOfBirth": [
        1990,
        1,
        16
    ]
  }
  ```

## Product Catalog

Endpoints for managing products.

### List All Products

- **GET** `/api/products`

  Returns a list of all available products.

  **Authentication:** Bearer Token

  **Response Body:**
  ```json
  [
      {
          "id": 1,
          "description": "Running Shoes",
          "price": 99.99,
          "imageUrl": "http://example.com/images/running_shoes.jpg"
      },
      {
          "id": 2,
          "description": "Basketball",
          "price": 49.99,
          "imageUrl": "http://example.com/images/basketball.jpg"
      }
  ]
  ```

### Create a New Product

- **POST** `/api/products`

  Adds a new product to the catalog.

  **Authentication:** Bearer Token

  **Request Body:**
  ```json
  {
      "description": "New Soccer Ball",
      "price": 29.99,
      "imageUrl": "http://example.com/images/soccerball.jpg"
  }
  ```

  **Response Body:**
  ```json
  {
      "id": 3,
      "description": "New Soccer Ball",
      "price": 29.99,
      "imageUrl": "http://example.com/images/soccerball.jpg"
  }
  ```

### Update a Product

- **PUT** `/api/products/{id}`

  Updates the details of a specific product.

  **Authentication:** Bearer Token

  **Request Body:**
  ```json
  {
      "description": "Premium Running Sneakers",
      "price": 129.99,
      "imageUrl": "http://example.com/images/premium_sneakers.jpg"
  }
  ```

  **Response Body:**
  ```json
  {
      "id": 3,
      "description": "Premium Running Sneakers",
      "price": 129.99,
      "imageUrl": "http://example.com/images/premium_sneakers.jpg"
  }
  ```

### Delete a Product

- **DELETE** `/api/products/{id}`

  Removes a product from the catalog.

  **Authentication:** Bearer Token

  **Response Body:** `204 No Content`

## Orders

Endpoints for creating and viewing orders.

### Create an Order (Checkout)

- **POST** `/api/orders`

  Creates a new order from the items in the user's cart.

  **Authentication:** Bearer Token

  **Request Body:**
  ```json
  {
      "customerId": 1,
      "orderItems": [
          {
              "productId": 1,
              "quantity": 2
          },
          {
              "productId": 2,
              "quantity": 1
          }
      ]
  }
  ```

  **Response Body:**
  ```json
  {
      "id": 1,
      "customerId": 1,
      "orderDate": "2025-10-19T10:00:00Z",
      "totalAmount": 249.97,
      "orderItems": [
          {
              "id": 1,
              "productId": 1,
              "quantity": 2,
              "price": 99.99
          },
          {
              "id": 2,
              "productId": 2,
              "quantity": 1,
              "price": 49.99
          }
      ]
  }
  ```

### List Orders for a Customer

- **GET** `/api/orders/customer/{id}`

  Retrieves the order history for a specific customer.

  **Authentication:** Bearer Token

  **Response Body:**
  ```json
  [
      {
          "id": 1,
          "customerId": 1,
          "orderDate": "2025-10-19T10:00:00Z",
          "totalAmount": 249.97,
          "orderItems": [
              {
                  "id": 1,
                  "productId": 1,
                  "quantity": 2,
                  "price": 99.99
              },
              {
                  "id": 2,
                  "productId": 2,
                  "quantity": 1,
                  "price": 49.99
              }
          ]
      }
  ]
  ```