import { db } from "../config/db.config.js";

export const Producto = {
    async listar() {
        const [rows] = await db.query("SELECT * FROM productos");
        return rows;
    },

    async obtenerPorNombre(nombre) {
        const [rows] = await db.query(
            "SELECT * FROM productos WHERE nombre LIKE ? LIMIT 1",
            [`%${nombre}%`]
        );
        return rows[0];
    },
};
