import conexion from "./server.js";
import dotenv from "dotenv";
import express from "express";
import weatherRoutes from "./src/routes/weather.routes.js"; // 👈 nuevo



const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use("/api/weather", weatherRoutes); // 👈 nuevo
// 1. Conectar a la base de datos
conexion();

// 2. Levantar el servidor
app.listen(PORT, () => {
    console.log(`🚀 Servidor corriendo en http://localhost:${PORT}`);
});