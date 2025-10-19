# E-commerce Microservices Project

This project implements a basic e-commerce system using a microservices architecture with Java and Spring Boot for the backend, and a Next.js application for the frontend.

## Architecture

The system is composed of the following microservices:

- **ms-config-server**: Centralized configuration server for all microservices.
- **ms-eureka-server**: Service discovery server.
- **ms-gateway**: API Gateway that acts as a single entry point for all client requests.
- **ms-customers**: Manages all business logic related to customers (full CRUD).
- **ms-products**: Manages product logic, including inventory and categories.
- **ms-orders**: Manages order logic, including creation and status tracking.
- **common**: Module with shared classes (e.g., domain events) among microservices.
- **e-commerce-sports-front**: Frontend application built with Next.js.

## Implemented Features

- **Customers**: Create, Read, Update, and Delete (CRUD).
- **Products**: Create, Read, Update and Delete (CRUD).
- **Orders**: Create, Read, and Update (CRU).
- **Asynchronous Communication**: Use of RabbitMQ for event communication between services (Outbox Pattern).

---

## Prerequisites

- JDK 21 or higher.
- Maven 3.9 or higher.
- Node.js and pnpm for the frontend.
- Docker and Docker Compose.

---

## Execution and Testing Guide

### 1. Run the Application (Recommended)

The easiest way to set up the entire environment is by using Docker Compose. This command will build the microservices images and start all the necessary containers (Database, RabbitMQ, all Spring services and the frontend application).

```bash
# From the project root, run:
docker-compose up --build
```

Once all services have started, the applications will be accessible at the following URLs:

- **Frontend Application**: `http://localhost:3000`
- **API Gateway**: `http://localhost:8082`

Other important ports:
- **Eureka Dashboard**: `http://localhost:8761`
- **RabbitMQ Management**: `http://localhost:15672` (user: `guest`, pass: `guest`)

### 2. Test the API Manually (Postman)

A Postman collection is included with examples for each API endpoint.

1.  **Import the collection**: Import the `postman/collection.json` file into your Postman client.
2.  **Make requests**: The collection contains requests for all functionalities, such as creating customers, placing orders, and managing products. All requests should be directed to the API Gateway (`http://localhost:8082`).

---

## Project Deliverables

- **Database Script**: The `Database.sql` file contains the DDL to create the entire database schema and some sample data.
- **Postman Collection**: The `postman/collection.json` file contains a complete collection to test all API endpoints.

---

## TODO

- Implement robust input validation in all microservices.
- Improve error handling and provide more meaningful error messages.
- Add authentication and authorization to the API Gateway.
- Implement a more sophisticated logging and tracing solution.
- Increase test coverage.