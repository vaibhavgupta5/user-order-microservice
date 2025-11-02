# Jest Testing Guide

## How Tests Work

Our tests use Jest to verify the business logic in `OrdersService` without requiring external dependencies like databases or running services.

## Test Structure

**Location:** `services/orders/test/ordersService.test.js`

### What We Test

1. **Order Creation with Valid User**
   - Mocks axios to return a fake user
   - Verifies order is created with correct total
   - Checks user info is embedded in response

2. **User Not Found Scenario**
   - Mocks axios to reject with 404
   - Verifies service throws proper error
   - Ensures error has correct status code

3. **Validation Errors**
   - Tests missing userId
   - Tests empty items array
   - Verifies 400 status code

## How Mocking Works

```javascript
import { jest } from '@jest/globals';
import axios from 'axios';

// Create spy on axios.get method
let axiosGetSpy = jest.spyOn(axios, 'get');

// Mock successful response
axiosGetSpy.mockResolvedValue({ data: { id: 'u1', name: 'Alice' } });

// Mock error response
axiosGetSpy.mockRejectedValue({ response: { status: 404 } });
```

### Why We Mock

- **Speed:** No need to start actual services or databases
- **Isolation:** Tests only business logic, not network/DB
- **Reliability:** Tests don't fail due to external factors
- **Control:** We decide exactly what responses to test

## Running Tests

```powershell
cd services/orders
npm test
```

## Test Output

```
PASS  test/ordersService.test.js
  OrdersService.createOrder
    ✓ creates an order when user exists (15 ms)
    ✓ throws 404 when user not found (4 ms)
    ✓ validation: missing userId or empty items (3 ms)

Test Suites: 1 passed, 1 total
Tests:       3 passed, 3 total
```

## What Gets Tested

### Business Logic
- Input validation (userId, items)
- User existence check via HTTP call
- Order total calculation
- Error handling and status codes
- Response formatting

### What's NOT Tested (Unit Level)
- Actual HTTP requests to Users service
- Real database operations
- Express routing
- Network errors

## ES6 Module Configuration

**package.json:**
```json
{
  "type": "module",
  "scripts": {
    "test": "node --experimental-vm-modules node_modules/jest/bin/jest.js --runInBand"
  },
  "jest": {
    "testEnvironment": "node",
    "transform": {},
    "globals": {
      "jest": true
    }
  }
}
```

The `--experimental-vm-modules` flag enables Jest to work with ES6 imports.

## Test Best Practices

1. **Each test is independent** - uses `beforeEach` to reset state
2. **Clear test names** - describes what scenario is being tested
3. **Mock external dependencies** - axios, database, etc.
4. **Test both success and failure** - happy path + error cases
5. **Verify behavior, not implementation** - check results, not internals

## Adding New Tests

To add a new test:

```javascript
test('your test description', async () => {
  // Setup
  axiosGetSpy.mockResolvedValue({ data: mockUser });
  
  // Execute
  const result = await service.createOrder(payload);
  
  // Verify
  expect(result).toMatchObject({ total: 100 });
});
```

## Integration Tests (Future)

For full end-to-end testing, you would:
- Start actual services (Users + Orders)
- Use real HTTP requests
- Possibly use mongodb-memory-server
- Test complete request/response flow
