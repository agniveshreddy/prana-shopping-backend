import { Container, CosmosClient } from "@azure/cosmos";
import dotenv from "dotenv";

// Existing environment variables take precedence, followed by .env and src/.env.
dotenv.config({ path: [".env", "src/.env"], quiet: true });



export function getProductsContainer(): Container {
    
    const { COSMOS_ENDPOINT, COSMOS_KEY, COSMOS_DATABASE, COSMOS_PRODUCTS_CONTAINER } = process.env;
    if (!COSMOS_ENDPOINT || !COSMOS_KEY || !COSMOS_DATABASE || !COSMOS_PRODUCTS_CONTAINER) {
        throw new Error("Cosmos DB configuration is incomplete");
    }
    try {
        const client = new CosmosClient({ endpoint: COSMOS_ENDPOINT, key: COSMOS_KEY });
        return client.database(COSMOS_DATABASE).container(COSMOS_PRODUCTS_CONTAINER);
    } catch (error) {
        console.error("Failed to initialize the Cosmos DB client or container reference.");
        throw error;
    }
}
