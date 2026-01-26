import express from "express";
import cors from "cors";
import mongoose from "mongoose";
import dotenv from "dotenv";
dotenv.config();

import authRoutes from "./auth/authRoutes.js";
import profileRoutes from "./routes/profileRoutes.js";
import { analyzeATS } from "./ats/atsEngine.js";
import multer from "multer";
import fs from "fs";
import mammoth from "mammoth";
import { createRequire } from "module";
const require = createRequire(import.meta.url);
const pdf = require("pdf-parse");
import OpenAI from "openai";

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY
});

// -------------------- APP BANAYA --------------------
const app = express();

// -------------------- MIDDLEWARE --------------------
app.use(cors());
app.use(express.json());
app.use("/uploads", express.static("uploads")); // Serve uploaded files

// -------------------- ROUTES ------------------------
app.use("/auth", authRoutes);
app.use("/profile", profileRoutes);

// -------------------- ATS ROUTES --------------------

// 1. Text-based ATS
app.post("/analyze-ats", async (req, res) => {
  const { resume, jobDescription } = req.body;
  const result = await analyzeATS(resume, jobDescription);
  res.json(result);
});

// 2. File-based ATS (PDF/DOCX)
const uploadAts = multer({ dest: "uploads/ats/" });

app.post("/upload-resume-ats", uploadAts.single("file"), async (req, res) => {
  try {
    const filePath = req.file?.path;
    const jobDescription = req.body.jobDescription;

    if (!filePath || !jobDescription) {
      return res.status(400).json({ error: "File and JD required" });
    }

    let resumeText = "";

    // Parse based on extension
    if (req.file.mimetype === "application/pdf") {
      const dataBuffer = fs.readFileSync(filePath);
      const data = await pdf(dataBuffer);
      resumeText = data.text;
    } else if (
      req.file.mimetype === "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
    ) {
      const result = await mammoth.extractRawText({ path: filePath });
      resumeText = result.value;
    } else {
      return res.status(400).json({ error: "Only PDF and DOCX supported" });
    }

    // Run ATS Engine
    const result = await analyzeATS(resumeText, jobDescription);

    // Cleanup file
    fs.unlinkSync(filePath);

    res.json({ ...result, extractedText: resumeText });

  } catch (err) {
    console.error("ATS Upload Error:", err);
    res.status(500).json({ error: "Failed to process file" });
  }
});

// -------------------- AI ROUTES ---------------------

// AI rewrite bullet / summary
app.post("/ai/rewrite", async (req, res) => {
  try {
    const { prompt } = req.body;

    const completion = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        { role: "system", content: "Rewrite resume text in ATS-optimized bullet style." },
        { role: "user", content: prompt }
      ]
    });

    res.json({ text: completion.choices[0].message.content });

  } catch (err) {
    console.log(err);
    res.status(500).json({ error: "AI rewriting failed" });
  }
});

// AI tailor resume to JD
app.post("/ai/tailor", async (req, res) => {
  try {
    const { resume, jd } = req.body;

    const completion = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        { role: "system", content: "Tailor resume summary and bullets to match job description. Keep it ATS friendly." },
        { role: "user", content: `JOB DESCRIPTION:\n${jd}\n\nRESUME DATA:\n${resume}` }
      ]
    });

    res.json({ text: completion.choices[0].message.content });

  } catch (err) {
    console.log(err);
    res.status(500).json({ error: "AI tailoring failed" });
  }
});

// -------------------- DB CONNECT --------------------
mongoose
  .connect(process.env.MONGO_URI, {
    dbName: "byan_users",
  })
  .then(() => console.log("Mongo Connected"))
  .catch((err) => console.log("Mongo Error:", err));

// -------------------- TEST ROUTE --------------------
app.get("/", (req, res) => {
  res.send("BYAN server running...");
});

// -------------------- SERVER START ------------------
const PORT = 5000;

app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
