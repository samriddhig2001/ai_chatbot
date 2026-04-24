import pdf from "pdf-parse";
import fs from "fs";
import Document from "../models/Document.js";
import { getEmbedding } from "../services/embeddingService.js";

export const uploadDoc = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: "No file uploaded" });
    }

    const file = fs.readFileSync(req.file.path);
    const data = await pdf(file);

    // Split text into ~500 character chunks
    const chunks = data.text.match(/.{1,500}/g);

    if (!chunks || chunks.length === 0) {
      return res.status(400).json({ error: "No text content found in document" });
    }

    let processed = 0;
    for (let chunk of chunks) {
      const trimmed = chunk.trim();
      if (!trimmed) continue;

      const embedding = await getEmbedding(trimmed);

      await Document.create({
        content: trimmed,
        embedding,
        filename: req.file.originalname,
      });

      processed++;
    }

    // Clean up temp file
    fs.unlinkSync(req.file.path);

    res.json({ message: "Document processed successfully", chunks: processed });
  } catch (error) {
    console.error("Upload error:", error.message);
    res.status(500).json({ error: "Failed to process document" });
  }
};
