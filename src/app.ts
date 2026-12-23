import express from "express";
import productRoutes from "./routes/productRoutes";

const app = express();

app.use("/api/products", productRoutes);

app.get("/health", (req, res) => {
  console.log("HEALTH API CALLED");

  res.status(200).json({
    status: "OK",
    server: "Prana Shopping Backend"
  });
});

export default app;