# User-Order Microservices

Two microservices (Orders and Users) built with Node.js, Express, and MongoDB using ES6 module syntax.

## Structure

```
services/
  orders/
    src/
      controllers/    - request handlers
      services/       - business logic
      models/         - mongoose schemas
      routes/         - route definitions
    test/             - jest unit tests
  users/
    src/              - mock users service
```

## Data Schemas

**User**
- id: string
- name: string  
- email: string

**Order**
- _id: string
- userId: string
- items: [{ name, price, quantity }]
- total: number
- status: string

## API

**Users Service**

`GET /users/:id`
- 200: user object
- 404: user not found

**Orders Service**

`POST /orders`
- Body: { userId, items: [{ name, price, quantity }] }
- 201: created order
- 400: validation error
- 404: user not found

`GET /orders/:id`
- 200: order object
- 404: order not found

## Running Locally

Start Users service:
```powershell
cd services/users
npm install
npm start
```

Start Orders service:
```powershell
cd services/orders
npm install
$env:USERS_SERVICE_BASE_URL='http://localhost:5000'; npm start
```

Run tests:
```powershell
cd services/orders
npm test
```

## How It Works

Orders service calls Users service to validate user exists before creating an order. If no MongoDB connection is provided, orders are stored in memory.

Set `MONGO_URI` env variable to use MongoDB persistence.

## Failure Strategies

**Users service down**
- Use timeouts and retries
- Circuit breaker pattern
- Accept orders optimistically and validate async

**Partial failures**
- Event-driven eventual consistency
- Saga pattern for multi-step flows
- Idempotency keys for retries

**Database failures**
- Retry idempotent operations
- Use message queue for durability

**Data consistency**
- Keep minimal user data in orders
- Async denormalization when needed
- Distributed tracing for debugging
