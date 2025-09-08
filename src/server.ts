import dotenv from "dotenv";
import express, { Request, Response } from "express";
import sequelize from "./config/db";
import productRoutes from "./routes/products/index";
import cors from "cors";

dotenv.config();

const app = express();
const PORT: number = Number(process.env.PORT) || 3000;

// Middleware para analizar JSON
app.use(express.json());

// Ruta principal
app.get("/", (req: Request, res: Response) => {
  res.send("¡Hola, mundo desde Node.js test!");
});

app.use(
  cors({
    origin: "*",
    methods: "GET,POST,PUT,DELETE",
    allowedHeaders: "Content-Type,Authorization",
    credentials: true,
  })
);

// Rutas
app.use("/products", productRoutes);

async function startServer() {
  try {
    await sequelize.authenticate();
    console.log("Conectado a la base de datos.");

    // Sincroniza modelos con la BD (crea tabla si no existe)
    await sequelize.sync();

    // Iniciar el servidor
    app.listen(PORT, () => {
      console.log(`🚀🚀 Server at http://localhost:${PORT} 🚀🚀`);
    });
  } catch (error) {
    console.error("No se pudo conectar :", error);
  }
}

startServer();
