// server.js
import express from "express";
//import { GoogleGenerativeAI } from '@google/generative-ai';
import cors from "cors";
import bodyParser from "body-parser";
import dotenv from "dotenv";
import symptomRoutes from "./routes/symptomRoutes.js";

dotenv.config(); // loads variables from .env
console.log("Loaded HuggingFace API key:", process.env.HUGGINGFACE_TOKEN ? "✅ Loaded" : "❌ Missing"); 

const app = express();

app.use(cors());
app.use(bodyParser.json());
app.use(express.static("public")); // serve HTML later

app.use("/api/symptoms", symptomRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running at http://localhost:${PORT}`));
