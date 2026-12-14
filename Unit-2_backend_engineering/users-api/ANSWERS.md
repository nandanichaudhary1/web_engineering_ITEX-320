# Assignment 2.2 - Written Answers

## 1. Middleware

If middleware does not call next() or send a response, the request will remain pending and the client will keep waiting.

If requireJson is registered after the users route, a form-encoded POST request may reach the route before the middleware checks its content type. Therefore, the middleware must be registered before the routes.

## 2. Dependency Injection

Dependency Injection means providing an object with the dependencies it needs instead of creating those dependencies inside it. In this project, container.js creates the repository, service and controller, then connects them together. This makes the code easier to test because we can replace real dependencies with fake ones.

## 3. New Tests

The middleware tests for rejecting non-JSON requests with status 415 and invalid UUID parameters with status 400 could not be written in Assignment 2.1 because those middleware features had not been implemented. Assignment 2.2 introduced these features, so we can now test them independently.
