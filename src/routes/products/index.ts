import express, { Router } from "express";
import {
  createProduct,
  deleteProduct,
  getProducts,
} from "../../controllers/productController";

const productRoutes: Router = express.Router();

productRoutes.get("/", getProducts);
productRoutes.post("/", createProduct);
productRoutes.delete("/:id", deleteProduct);

export default productRoutes;
