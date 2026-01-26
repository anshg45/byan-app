import express from "express";
import multer from "multer";
import { getProfile, updateProfile, uploadResume, applyForJob } from "../controllers/profileController.js";
import { authMiddleware } from "../middleware/authMiddleware.js";
import fs from "fs";

const router = express.Router();

// Ensure uploads directory exists
const uploadDir = "uploads/resumes";
if (!fs.existsSync(uploadDir)){
    fs.mkdirSync(uploadDir, { recursive: true });
}

// Multer Config
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, uploadDir);
  },
  filename: function (req, file, cb) {
    // timestamp-filename
    cb(null, Date.now() + "-" + file.originalname.replace(/\s+/g, '-'));
  }
});

const upload = multer({ 
    storage: storage,
    limits: { fileSize: 5 * 1024 * 1024 }, // 5MB limit
    fileFilter: (req, file, cb) => {
        if (file.mimetype === "application/pdf" || file.mimetype === "application/vnd.openxmlformats-officedocument.wordprocessingml.document") {
            cb(null, true);
        } else {
            cb(new Error("Only PDF and DOCX files are allowed"));
        }
    }
});

// Routes
router.get("/", authMiddleware, getProfile);
router.put("/", authMiddleware, updateProfile);
router.post("/resume", authMiddleware, upload.single("resume"), uploadResume);
router.post("/apply", authMiddleware, applyForJob);

export default router;
