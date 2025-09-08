import { Request, Response, NextFunction } from "express";
import Product from "../models/product.model"; 

// GET /products
export async function getProducts(req: Request, res: Response) {
  try {
    const products = await Product.findAll();
    res.json(products);
  } catch (error) {
    console.error("Error fetching products:", error);
    res.status(500).json({ errorMessage: "Internal Server Error", error });
  }
}

// POST /products
export async function createProduct(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    const { name, description, price } = req.body as {
      name: string;
      description: string;
      price: number;
    };

    if (!name || !description || !price) {
      return res.status(400).json({
        errorMessage: `All fields are required: ${name}, ${description}, ${price}`,
      });
    }

    const newProduct = await Product.create({ name, description, price });

    res.status(201).json(newProduct);
  } catch (error) {
    console.error("Error creating product:", error);
    res.status(500).json({ errorMessage: "Internal Server Error", error });
  }
}

// DELETE /products/:id
export async function deleteProduct(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    const { id } = req.params;

    if (!id) {
      return res.status(400).json({ message: "ID del producto es requerido" });
    }

    const deleted = await Product.destroy({
      where: { id: Number(id) },
    });

    if (deleted) {
      res.json({ message: `Producto con id=${id} eliminado correctamente` });
    } else {
      res.status(404).json({ message: `Producto con id=${id} no encontrado` });
    }
  } catch (error) {
    console.error("Error deleting product:", error);
    res.status(500).json({ errorMessage: "Internal Server Error", error });
  }
}
