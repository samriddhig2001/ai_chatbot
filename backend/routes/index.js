import express from "express";
import multer from "multer";
import { uploadDoc } from "../controllers/uploadController.js";
import { chat } from "../controllers/chatController.js";

const router = express.Router();

// Multer config: store uploads in /uploads folder
const upload = multer({
  dest: "uploads/",
  limits: { fileSize: 10 * 1024 * 1024 }, // 10MB max
  fileFilter: (req, file, cb) => {
    if (file.mimetype === "application/pdf" || file.mimetype === "text/plain") {
      cb(null, true);
    } else {
      cb(new Error("Only PDF and text files are allowed"), false);
    }
  },
});

router.post("/upload", upload.single("file"), uploadDoc);
router.post("/chat", chat);

export default router;
