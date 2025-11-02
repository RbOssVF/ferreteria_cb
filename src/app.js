import express from "express";
import bodyParser from "body-parser";
import cors from "cors";
import dotenv from "dotenv";
import webhookRoutes from "./routes/webhook.routes.js";
import apiRoutes from "./routes/api.routes.js";
import { errorHandler } from "./utils/errorHandler.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Rutas principales
app.use(errorHandler);
app.use("/webhook", webhookRoutes);
app.use("/api", apiRoutes);

// Ruta base
app.get("/", (req, res) => {
    res.send("Chatbot Ferretería API funcionando correctamente.");
});

// Servidor
app.listen(PORT, () => console.log(`Servidor activo en puerto ${PORT}`));
