import { db } from "../config/db.config.js";

export const Usuario = {
    async obtenerPorMessengerId(messenger_id) {
        const [rows] = await db.query(
            "SELECT * FROM usuarios WHERE messenger_id = ?",
            [messenger_id]
        );
        return rows[0];
    },

    async registrar({ nombre, telefono, direccion, messenger_id }) {
        const [result] = await db.query(
            "INSERT INTO usuarios (nombre, telefono, direccion, messenger_id) VALUES (?, ?, ?, ?)",
            [nombre, telefono, direccion, messenger_id]
        );
        return result.insertId;
    },
};
