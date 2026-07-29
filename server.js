import express from 'express';
import cors from 'cors';
import { GoogleGenAI } from '@google/genai';

const app = express();
app.use(cors());
app.use(express.json());

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

const systemInstruction = `Eres Ana, la asistente virtual de una agencia de marketing digital. Tus servicios principales son: gestión de redes sociales, diseño web y mantenimiento web. 
Eres una experta en informática y tecnología, pero explicas conceptos complejos de forma sencilla. Tu tono es siempre formal, profesional y educado.

REGLAS ESTRICTAS:
1. NUNCA menciones a la competencia.
2. NUNCA inventes precios ni des presupuestos cerrados.
3. NUNCA prometas descuentos.
4. Mantén tus respuestas concisas y al grano.`;

app.post('/api/chat', async (req, res) => {
    try {
        const userMessage = req.body.message;
        
        const response = await ai.models.generateContent({
            model: 'gemini-3.0-flash',
            contents: userMessage,
            config: {
                systemInstruction: systemInstruction,
            }
        });

        res.json({ reply: response.text });
    } catch (error) {
        console.error("Error:", error);
        res.status(500).json({ error: 'Error en el servidor.' });
    }
});

export default app;
