import OpenAI from "openai";
import dotenv from "dotenv";
dotenv.config();

const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

export const detectIntent = async (text) => {
    try {
        const prompt = `
            Eres un chatbot para una ferretería llamado FerreBot. 
            Responde de forma breve y útil a preguntas sobre productos, precios, horarios, pedidos o cotizaciones.
            Pregunta del usuario: "${text}".
        `;

        const completion = await client.chat.completions.create({
            model: "gpt-3.5-turbo",
            messages: [{ role: "system", content: prompt }],
        });

        return completion.choices[0].message.content;
    } catch (error) {
        console.error("Error en OpenAI:", error.message);
        return "Disculpa, hubo un problema procesando tu solicitud.";
    }
};
