// routes/symptomRoutes.js
import express from "express";
import { analyzeSymptoms } from "../controllers/symptomController.js";

const router = express.Router();

router.post("/", analyzeSymptoms);

export default router;
