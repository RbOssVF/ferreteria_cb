import express from "express";
import { listarProductos, crearPedido, listarPedidos } from "../controllers/api.controller.js";

const router = express.Router();

router.get("/productos", listarProductos);

router.post("/pedidos", crearPedido);

router.get("/pedidos/:usuario_id", listarPedidos);

export default router;
