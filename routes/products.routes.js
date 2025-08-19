import express from "express";
import db from "../models/index.js"; // 👈 en ESM siempre pon la extensión .js

const router = express.Router();

// Crear producto
router.post("/", async (req, res) => {
    try {
        const product = await db.Productos.create(req.body);
        res.status(201).json(product);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
});

// Obtener todos los productos
router.get("/", async (req, res) => {
    try {
        const products = await db.Productos.findAll();
        res.json(products);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Obtener un producto por ID
router.get("/:id", async (req, res) => {
    try {
        const product = await db.Productos.findByPk(req.params.id);
        if (product) {
            res.json(product);
        } else {
            res.status(404).json({ error: "Producto no encontrado" });
        }
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Actualizar producto
router.put("/:id", async (req, res) => {
    try {
        const [updated] = await db.Productos.update(req.body, {
            where: { id: req.params.id },
        });
        if (updated) {
            const updatedProduct = await db.Productos.findByPk(req.params.id);
            res.json(updatedProduct);
        } else {
            res.status(404).json({ error: "Producto no encontrado" });
        }
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
});

// Actualizar parcialmente un producto (PATCH)
router.patch("/:id", async (req, res) => {
    try {
        const [updated] = await db.Productos.update(req.body, {
            where: { id: req.params.id },
        });

        if (updated) {
            const updatedProduct = await db.Productos.findByPk(req.params.id);
            res.json(updatedProduct);
        } else {
            res.status(404).json({ error: "Producto no encontrado" });
        }
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
});


// Eliminar producto
router.delete("/:id", async (req, res) => {
    try {
        const deleted = await db.Productos.destroy({
            where: { id: req.params.id },
        });
        if (deleted) {
            res.status(204).send();
        } else {
            res.status(404).json({ error: "Producto no encontrado" });
        }
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

export default router;