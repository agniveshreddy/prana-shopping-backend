import { Container, CosmosClient } from "@azure/cosmos";
import { DefaultAzureCredential } from "@azure/identity";
import dotenv from "dotenv";

dotenv.config({ path: [".env", "src/.env"], quiet: true });

const {
  COSMOS_ENDPOINT,
  COSMOS_DATABASE,
  COSMOS_PRODUCTS_CONTAINER,
  AZURE_CLIENT_ID
} = process.env;

// Validate configuration when the application starts.
if (!COSMOS_ENDPOINT || !COSMOS_DATABASE || !COSMOS_PRODUCTS_CONTAINER) {
  throw new Error("Missing Cosmos DB environment variables");
}

const credential = new DefaultAzureCredential({
  managedIdentityClientId: AZURE_CLIENT_ID
});

const client = new CosmosClient({
  endpoint: COSMOS_ENDPOINT,
  aadCredentials: credential
});

const database = client.database(COSMOS_DATABASE);
const productsContainer = database.container(COSMOS_PRODUCTS_CONTAINER);

export function getProductsContainer(): Container {
  return productsContainer;
}