import { Request, Response } from "express";
import { getProducts } from "../services/productService";

export async function listProducts(_req: Request, res: Response): Promise<void> {
  try {
    res.json({ products: await getProducts() });
  } catch {
    res.status(500).json({ error: "Unable to retrieve products" });
  }
}