import { Producto } from "../models/producto.model.js";
import { Pedido } from "../models/pedido.model.js";
import { Usuario } from "../models/usuario.model.js";

export const listarProductos = async (req, res, next) => {
    try {
        const productos = await Producto.listar();
        res.json({ success: true, data: productos });
    } catch (error) {
        next(error);
    }
};

export const crearPedido = async (req, res, next) => {
    try {
        const { messenger_id, descripcion, total } = req.body;

        // Validar datos
        if (!messenger_id || !descripcion || !total) {
            return res.status(400).json({ success: false, message: "Datos incompletos." });
        }

        // Obtener usuario o crearlo
        let usuario = await Usuario.obtenerPorMessengerId(messenger_id);
        if (!usuario) {
            const nuevoId = await Usuario.registrar({
                nombre: "Cliente Messenger",
                telefono: "",
                direccion: "",
                messenger_id,
            });
            usuario = { id: nuevoId };
        }

        // Crear pedido
        const pedidoId = await Pedido.crear({
            usuario_id: usuario.id,
            descripcion,
            total,
        });

        res.json({ success: true, message: "Pedido registrado correctamente", pedidoId });
    } catch (error) {
        next(error);
    }
};

export const listarPedidos = async (req, res, next) => {
    try {
        const { usuario_id } = req.params;
        const pedidos = await Pedido.listarPorUsuario(usuario_id);
        res.json({ success: true, data: pedidos });
    } catch (error) {
        next(error);
    }
};
