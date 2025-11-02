import { db } from "../config/db.config.js";

export const Pedido = {
    async crear({ usuario_id, descripcion, total }) {
        const [result] = await db.query(
            "INSERT INTO pedidos (usuario_id, descripcion, total) VALUES (?, ?, ?)",
            [usuario_id, descripcion, total]
        );
        return result.insertId;
    },

    async listarPorUsuario(usuario_id) {
        const [rows] = await db.query(
            "SELECT * FROM pedidos WHERE usuario_id = ? ORDER BY created_at DESC",
            [usuario_id]
        );
        return rows;
    },
};
