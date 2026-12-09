
# Assignment 1.2 - Notes

### 1. CSR vs SSR vs SSG

- CSR (Client Side Rendering): The browser uses JavaScript to render the page. For example, a dashboard where users interact with different components.

- SSR (Server Side Rendering): The server generates the HTML and sends it to the browser. For example, an e-commerce website where product pages need to load with updated information.

- SSG (Static Site Generation): HTML pages are generated during the build time instead of for every request. For example, a blog or documentation website.

### 2. What is hydration?

Hydration is when React connects JavaScript with HTML that was already rendered by the server. It adds event handlers and makes the page interactive.

### 3. When is Context the wrong tool?

Context is not always necessary. If data is only needed by a few nearby components, passing props is easier. It is also not the best choice for frequently changing state or handling complex server data. In those cases local state or other libraries can be more suitable.

### 4. What does StrictMode double invoke teach us?

StrictMode helps us find problems in our components during development. It may render components more than once and runs an extra effect setup and cleanup cycle. This helps us identify side effects and check whether cleanup is working properly. These extra checks are only for development.
