import { GoogleGenAI } from "@google/genai"; // ESModule (ESM)
import "dotenv/config";
import express from "express";
import cors from "cors";

// init Express-nya
const app = express();
app.use(cors()); // CORS: Cross-Origin Resource Sharing
app.use(express.json()); // memperbolehkan request dengan Content-Type: application/json
app.use(express.static("public")); // untuk melayani file statis dari folder "public"

// The client gets the API key from the environment variable `GEMINI_API_KEY`.
const ai = new GoogleGenAI({});

// tambahkan route handler
app.post('/api/chat', async (req, res) => {
    // guard clause (satpam)
    if(!req.body) {
        // lempar 400
        return res.status(400).send("Tidak ada request body nih!");
    }

    try {
         const { messages } = req.body;

        // kasih satpam lagi buat periksa isi payload-nya
        if(!messages || !Array.isArray(messages) || !messages.length)  {
            return res.status(400).send("Tidak ada pesan nih, atau pesannya harus array!");
        }
        const contents = messages.map(msg => ({
            role: msg.role,
            parts: [{ text: msg.content }]
        }));

        const aiResponse = await ai.models.generateContent({
            config:{
                systemInstruction: {
                    parts: [
                        { text: "Anda adalah assisten virtual dari Lala Bakery. Ucapkan salam selamat datang di Lala Bakery dan bertanya ke customer apa yang bisa dibantu." }
                    ]
                }
            },
            model: "gemini-2.5-flash",
            contents,
        });
        return res.status(200).json({
            response: aiResponse.text
        });
    } catch(e){
        return res.status(500).send(e.message);
    }
});


app.listen("3000", ()=> {
    console.log("Server ready on port 3000");
})