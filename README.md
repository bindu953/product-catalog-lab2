# Lab 2: Promises and Error Handling Challenge

## Project Overview

This project simulates a fetch product catalog information,fetch product reviews, and fetch sales reports
using asynchronous API calls.

The application uses TypeScript Promises, Promise chaining,
custom error classes, and centralized error handling to manage
successful and failed API requests.

## Features

- Fetch and display product catalog information.
- Retrieve product reviews using a specific product ID.
- Fetch and display sales report information.
- Simulate asynchronous API calls using `setTimeout()`.
- Simulate random API failures using `Math.random()`.
- Chain multiple asynchronous operations using `.then()`.
- Handle errors using `.catch()`.
- Implement custom `NetworkError` and `DataError` classes.
- Identify error types using `instanceof`.
- Display a completion message using `.finally()`.

## Technologies Used

- TypeScript
- Node.js
- JavaScript Promises
- npm

## Project Structure

```text
product-catalog-lab2/
├── src/
│   ├── apiSimulator.ts
│   ├── customErrors.ts
│   └── index.ts
├── .gitignore
├── package.json
├── package-lock.json
├── tsconfig.json
├── reflections.md
└── README.md
```

## API Simulation

| Function | Description | Delay |
| --- | --- | --- |
| `fetchProductCatalog()` | Fetches product catalog | 1 second |
| `fetchProductReviews(productId)` | Fetches reviews for a specific product | 1.5 seconds |
| `fetchSalesReport()` | Fetches sales report | 1 second |

Each API call simulates an 80% chance of network success
and a 20% chance of network failure.

## Error Handling

The application uses two custom error classes:

- `NetworkError`: Handles simulated network-related failures.
- `DataError`: Handles data-related issues, such as an invalid
  product ID.

A reusable `handleError()` function identifies and displays
appropriate error messages using `instanceof`.

## How to Run the Application

1. Install the required dependencies.

   ```bash
   npm install
   ```

2. Compile the TypeScript files.

   ```bash
   npx tsc
   ```

3. Run the application.

   ```bash
   node dist/index.js
   ```

## Testing

The application can be tested for the following scenarios:

- Successful API requests.
- Product catalog retrieval failure.
- Product review retrieval failure.
- Sales report retrieval failure.
- Invalid product ID.
- Execution of `.finally()` after success or failure.

The console output may vary each time the application is
executed because API failures are randomly generated.

## Reflections

The answers to the critical thinking questions and key
learnings are documented in [reflections.md](./reflections.md).

