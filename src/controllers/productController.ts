import { Request, Response } from "express";
import { getProducts } from "../services/productService";

export async function listProducts(_req: Request, res: Response): Promise<void> {
  try {
    res.json({ products: await getProducts() });
  } catch(error) {
    console.error("Products API error:", error);
    res.status(500).json({
      error: "Unable to retrieve products"
    });
  }
}