# Lab 2: Promises and Error Handling Challenge

## Project Overview

This project simulates asynchronous API calls to fetch product
catalog information, product reviews, and sales reports .

The application uses TypeScript Promises, Promise chaining,
custom error classes, and centralized error handling to manage
successful and failed API requests.

## Critical Thinking Questions

### 1. Why is it important to handle errors for each individual API call rather than just at the end of the promise chain?

Handling errors for each individual API call helps prevent one
failed request from interrupting the entire application.

Individual error handling also makes it easier to identify
which API call failed, display meaningful error messages,
and improve the reliability of the application.

In my implementation, I used a single `.catch()` block at the
end of the Promise chain to handle errors from all three API calls.

If one API call fails, the remaining `.then()` blocks are skipped,
and execution moves directly to the `.catch()` block.

I also used `.finally()` to display a completion message
regardless of whether the Promise chain succeeds or fails.

### 2. How does using custom error classes improve debugging and error identification?

Custom error classes help distinguish between different types
of errors, such as network-related errors and data-related errors.

In my implementation, I created two custom error classes
by extending the built-in `Error` class:

- `NetworkError`: Handles simulated network-related failures
  while fetching the product catalog, product reviews,
  or sales report.
- `DataError`: Handles data-related issues, such as requesting
  reviews for a product ID that does not exist.

I created a reusable `handleError()` function that uses the
`instanceof` operator to identify the specific type of error
and display an appropriate error message.

This approach reduces repetitive error-handling code,
improves code readability, simplifies debugging, and makes
error handling more organized and maintainable.

### 3. When might a retry mechanism be more effective than an immediate failure response?

A retry mechanism is useful when an API request fails due to
temporary issues, such as network interruptions, request
timeouts, or temporary server unavailability.

Instead of immediately returning a failure, retrying gives
the request another opportunity to succeed and improves
application reliability.

In my current implementation, I used `Math.random()` to simulate an
80% chance of network success and a 20% chance of network
failure for each API request.

A retry mechanism could improve the reliability of the
application by allowing failed network requests to be
attempted again.

However, retrying may not be useful for permanent errors,
such as an invalid product ID or incorrect request data.

Custom error classes can help determine whether an error
should be retried. For example, a `NetworkError` may be
suitable for retrying, whereas a `DataError` caused by an
invalid product ID requires correcting the input.

The retry mechanism is not implemented in this project
because it is an optional challenge.

## Key Learnings

Through this lab, I learned how to:

- Define TypeScript interfaces for product and sales report data.
- Create and consume Promises in TypeScript.
- Simulate asynchronous API calls using `setTimeout()`.
- Simulate random API failures using `Math.random()`.
- Use `resolve()` and `reject()` to manage Promise outcomes.
- Chain multiple asynchronous operations using `.then()`.
- Pass resolved data between Promise chain operations.
- Retrieve product-specific reviews using the `find()` method.
- Handle rejected Promises using `.catch()`.
- Execute completion logic using `.finally()`.
- Create custom error classes by extending the built-in `Error` class.
- Identify different error types using the `instanceof` operator.
- Use the `unknown` type for safer error handling.
- Create reusable functions for centralized error handling.
- Understand the benefits of individual API error handling
  and retry mechanisms.
- Improve application reliability through proper error handling.