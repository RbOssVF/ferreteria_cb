import OpenAI from "openai";
import fs from "fs";
import path from "path";
import dotenv from "dotenv";
dotenv.config();

const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

// Generar embeddings de preguntas frecuentes
export const generarEmbeddings = async (textos) => {
    const embeddings = await Promise.all(
        textos.map(async (t) => {
            const res = await client.embeddings.create({
                model: "text-embedding-3-small",
                input: t,
            });
            return { text: t, vector: res.data[0].embedding };
        })
    );
    fs.writeFileSync(
        path.join(VECTOR.path, "faqs.json"),
        JSON.stringify(embeddings)
    );
};

// Buscar el texto más similar
export const buscarFAQ = async (pregunta) => {
    const data = JSON.parse(
        fs.readFileSync(path.join(VECTOR.path, "faqs.json"))
    );
    const res = await client.embeddings.create({
        model: "text-embedding-3-small",
        input: pregunta,
    });
    const userVector = res.data[0].embedding;

    const cosine = (a, b) =>
        a.reduce((sum, ai, i) => sum + ai * b[i], 0) /
        (Math.sqrt(a.reduce((sum, ai) => sum + ai * ai, 0)) *
            Math.sqrt(b.reduce((sum, bi) => sum + bi * bi, 0)));

    let mejor = { text: "", sim: 0 };
    for (const e of data) {
        const sim = cosine(e.vector, userVector);
        if (sim > mejor.sim) mejor = { text: e.text, sim };
    }

    return mejor.sim > 0.8 ? mejor.text : null;
};
