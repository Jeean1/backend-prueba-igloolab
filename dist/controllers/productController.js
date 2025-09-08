"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.getProducts = getProducts;
exports.createProduct = createProduct;
exports.deleteProduct = deleteProduct;
const product_model_1 = __importDefault(require("../models/product.model"));
// GET /products
async function getProducts(req, res) {
    try {
        const products = await product_model_1.default.findAll();
        res.json(products);
    }
    catch (error) {
        console.error("Error fetching products:", error);
        res.status(500).json({ errorMessage: "Internal Server Error", error });
    }
}
// POST /products
async function createProduct(req, res, next) {
    try {
        const { name, description, price } = req.body;
        if (!name || !description || !price) {
            return res.status(400).json({
                errorMessage: `All fields are required: ${name}, ${description}, ${price}`,
            });
        }
        const newProduct = await product_model_1.default.create({ name, description, price });
        res.status(201).json(newProduct);
    }
    catch (error) {
        console.error("Error creating product:", error);
        res.status(500).json({ errorMessage: "Internal Server Error", error });
    }
}
// DELETE /products/:id
async function deleteProduct(req, res, next) {
    try {
        const { id } = req.params;
        if (!id) {
            return res.status(400).json({ message: "ID del producto es requerido" });
        }
        const deleted = await product_model_1.default.destroy({
            where: { id: Number(id) },
        });
        if (deleted) {
            res.json({ message: `Producto con id=${id} eliminado correctamente` });
        }
        else {
            res.status(404).json({ message: `Producto con id=${id} no encontrado` });
        }
    }
    catch (error) {
        console.error("Error deleting product:", error);
        res.status(500).json({ errorMessage: "Internal Server Error", error });
    }
}
