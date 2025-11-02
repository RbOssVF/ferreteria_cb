import axios from "axios";
import { META } from "../config/meta.config.js";

export const sendMessage = async (recipientId, text) => {
    try {
        await axios.post(
            `${META.API_URL}?access_token=${META.ACCESS_TOKEN}`,
            {
                recipient: { id: recipientId },
                message: { text },
            }
        );
    } catch (err) {
        console.error("Error al enviar mensaje a Meta:", err.message);
    }
};
