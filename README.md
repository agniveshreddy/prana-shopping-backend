# My ecommerce

A Node.js API built with Express and TypeScript. Products are read from an Azure Cosmos DB for NoSQL container.

Requires Node.js 18 or later.

## Getting started

Install dependencies with `npm install`, then start the development server with `npm run dev`. The server listens on port 3000 by default; set the `PORT` environment variable to change it.

Configure `COSMOS_ENDPOINT`, `COSMOS_KEY`, `COSMOS_DATABASE`, and `COSMOS_PRODUCTS_CONTAINER` as environment variables or in a local `.env` file at the project root (the existing `src/.env` is also supported). Environment variables take precedence. Keep credentials out of source control. The configured database and container must already exist, and product documents should contain `id`, `name`, `price`, and `currency`; Cosmos DB IDs are strings.

If PowerShell blocks `npm.ps1`, use `npm.cmd` instead of `npm` in these commands.

Send a GET request to `http://localhost:3000/api/products` to retrieve products from the configured container.

For a production build, run `npm run build` followed by `npm start`. Run `npm test` to build and test the API with a mocked Cosmos DB container.

To debug in VS Code, run the development server using JavaScript Debug Terminal, or set a breakpoint and start the application from that terminal.