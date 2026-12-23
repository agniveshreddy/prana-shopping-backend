const { test } = require("node:test");
const assert = require("node:assert/strict");
const cosmos = require("../dist/config/cosmos");
const app = require("../dist/app").default;

async function startServer(t) {
  const server = app.listen(0);
  t.after(() => new Promise((resolve, reject) => {
    server.close((error) => error ? reject(error) : resolve());
  }));
  return `http://127.0.0.1:${server.address().port}/api/products`;
}

test("GET /api/products returns products from Cosmos DB as JSON", async (t) => {
  const products = [{ id: "1", name: "Wireless Headphones", price: 79.99, currency: "USD" }];
  let actualQuery;
  t.mock.method(cosmos, "getProductsContainer", () => ({
    items: {
      query(query) {
        actualQuery = query;
        return { fetchAll: async () => ({ resources: products }) };
      },
    },
  }));

  const response = await fetch(await startServer(t));
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type"), /application\/json/);
  assert.deepEqual(await response.json(), { products });
  assert.equal(actualQuery, "SELECT c.id, c.name, c.price, c.currency FROM c");
});

test("GET /api/products returns an error if Cosmos DB fails", async (t) => {
  const log = t.mock.method(console, "error", () => {});
  t.mock.method(cosmos, "getProductsContainer", () => ({
    items: { query: () => ({ fetchAll: async () => { throw Object.assign(new Error("database unavailable"), { code: 404 }); } }) },
  }));

  const response = await fetch(await startServer(t));
  assert.equal(response.status, 500);
  assert.deepEqual(await response.json(), { error: "Unable to retrieve products" });
  assert.deepEqual(log.mock.calls[0].arguments, ["Cosmos DB product query failed. Error code:", 404]);
});
