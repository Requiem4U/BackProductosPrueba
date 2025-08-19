import dotenv from "dotenv";
import express from "express";
import cors from "cors";
import db from "./models/index.js";
import productsRouter from "./routes/products.routes.js";

dotenv.config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Rutas
app.use("/api/productos", productsRouter);

// Sincronizar DB e iniciar servidor
await db.sequelize.sync({ alter: true }).then(() => {
    const PORT = process.env.PORT || 3000;
    app.listen(PORT, () => {
        console.log(`Servidor corriendo en http://localhost:${PORT}/api/productos`);
    });
});
