# Lab 2: Promises and Error Handling Challenge

## Project Overview

This project simulates an e-commerce dashboard that fetches product
catalog information, product reviews, and sales reports using
asynchronous API calls.

The application uses TypeScript Promises, Promise chaining, and
error handling to manage successful and failed API requests.

##
## Critical Thinking Questions

### 1. Why is it important to handle errors for each individual API call rather than just at the end of the promise chain?

Handling errors for each individual API call helps prevent one
failed request from interrupting the entire application.

For example, if fetching reviews for one product fails, the
application can still retrieve reviews for other products and
fetch the sales report.

Individual error handling also makes it easier to identify
which API call failed, display meaningful error messages,
and improve the reliability of the application.

### 2. How does using custom error classes improve debugging and error identification?

Custom error classes help distinguish between different types
of errors, such as network-related errors and data-related errors.

By using `NetworkError`, `DataError`, and the `instanceof`
operator, the application can identify the specific type of
error and handle it appropriately.

This improves code readability, simplifies debugging, and
makes error handling more organized and maintainable.

### 3. When might a retry mechanism be more effective than
an immediate failure response?

A retry mechanism is useful when an API request fails due to
temporary issues, such as network interruptions, request
timeouts, or temporary server unavailability.

Instead of immediately returning a failure, retrying gives
the request another opportunity to succeed and improves
application reliability.

However, retrying may not be useful for permanent errors,
such as an invalid product ID or incorrect request data.

The retry mechanism is not implemented in this project because it is an optional challenge.

## Key Learnings

Through this lab, I learned how to:

- Create and consume Promises in TypeScript.
- Chain multiple asynchronous operations using `.then()`.
- Handle rejected Promises using `.catch()`.
- Execute cleanup operations using `.finally()`.
- Create and use custom error classes.
- Improve application reliability through proper error handling.