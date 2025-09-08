"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const dotenv_1 = __importDefault(require("dotenv"));
const express_1 = __importDefault(require("express"));
const db_1 = __importDefault(require("./config/db"));
const index_1 = __importDefault(require("./routes/products/index"));
const cors_1 = __importDefault(require("cors"));
dotenv_1.default.config();
const app = (0, express_1.default)();
const PORT = Number(process.env.PORT) || 3000;
// Middleware para analizar JSON
app.use(express_1.default.json());
// Ruta principal
app.get("/", (req, res) => {
    res.send("¡Hola, mundo desde Node.js!");
});
app.use((0, cors_1.default)({
    origin: "*",
    methods: "GET,POST,PUT,DELETE",
    allowedHeaders: "Content-Type,Authorization",
    credentials: true,
}));
// Rutas
app.use("/products", index_1.default);
async function startServer() {
    try {
        await db_1.default.authenticate();
        console.log("Conectado a la base de datos.");
        // Sincroniza modelos con la BD (crea tabla si no existe)
        await db_1.default.sync();
        // Iniciar el servidor
        app.listen(PORT, () => {
            console.log(`🚀🚀 Server at http://localhost:${PORT} 🚀🚀`);
        });
    }
    catch (error) {
        console.error("No se pudo conectar :", error);
    }
}
startServer();
