import { Container, CosmosClient } from "@azure/cosmos";
import dotenv from "dotenv";

// Existing environment variables take precedence, followed by .env and src/.env.
dotenv.config({ path: [".env", "src/.env"], quiet: true });



export function getProductsContainer(): Container {
    const { CosmosClient } = require("@azure/cosmos");
    const { DefaultAzureCredential } = require("@azure/identity");
    const credential = new DefaultAzureCredential();

    const client = new CosmosClient({
        endpoint: process.env.COSMOS_ENDPOINT,
        aadCredentials: credential
    });

    const { COSMOS_ENDPOINT, COSMOS_KEY,
        COSMOS_DATABASE, COSMOS_PRODUCTS_CONTAINER } = process.env;
    const database = client.database(COSMOS_DATABASE);
    const productsContainer = database.container(COSMOS_PRODUCTS_CONTAINER);

    return productsContainer;
}
