import { getProductsContainer } from "../config/cosmos";

export async function getProducts() {
  const productsContainer = await getProductsContainer();
  try {
    const { resources } = await productsContainer.items
      .query("SELECT c.id, c.title, c.subTitle, c.categoryId, c.quantity, c.originalPrice, c.discount, c.discountedPrice, c.rating FROM c")
      .fetchAll();
    return resources;
  } catch (error: unknown) {
    const code = typeof error === "object" && error !== null && "code" in error
      ? error.code
      : undefined;
    const safeCode = typeof code === "number" ||
      (typeof code === "string" && /^[A-Z0-9_]+$/.test(code)) ? code : "unknown";
    console.error("Cosmos DB product query failed. Error code:", safeCode);
    throw error;
  }
}
