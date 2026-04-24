import Document from "../models/Document.js";
import { getEmbedding } from "../services/embeddingService.js";
import { cosineSimilarity } from "../utils/similarity.js";
import axios from "axios";

export const chat = async (req, res) => {
  try {
    const { query } = req.body;

    if (!query || !query.trim()) {
      return res.status(400).json({ error: "Query is required" });
    }

    // Step 1: Embed the user query
    const queryEmbedding = await getEmbedding(query);

    // Step 2: Fetch all document chunks from MongoDB
    const docs = await Document.find();

    if (docs.length === 0) {
      return res.json("No documents found. Please upload a document first.");
    }

    // Step 3: Score each chunk by cosine similarity
    const scored = docs.map((doc) => ({
      content: doc.content,
      score: cosineSimilarity(queryEmbedding, doc.embedding),
    }));

    // Step 4: Pick top 3 most relevant chunks
    const topDocs = scored
      .sort((a, b) => b.score - a.score)
      .slice(0, 3)
      .map((d) => d.content)
      .join("\n\n");

    // Step 5: Send context + query to Groq (LLaMA3)
    const groqResponse = await axios.post(
      "https://api.groq.com/openai/v1/chat/completions",
      {
        model: "llama3-8b-8192",
        messages: [
          {
            role: "system",
            content:
              "You are a helpful assistant. Answer questions strictly based on the provided context. If the answer is not in the context, say 'I don't have enough information to answer that.'",
          },
          {
            role: "user",
            content: `Context:\n${topDocs}\n\nQuestion: ${query}`,
          },
        ],
        temperature: 0.3,
        max_tokens: 512,
      },
      {
        headers: {
          Authorization: `Bearer ${process.env.GROQ_API_KEY}`,
          "Content-Type": "application/json",
        },
      }
    );

    const answer = groqResponse.data.choices[0].message.content;
    res.json({ answer });
  } catch (error) {
    console.error("Chat error:", error.message);
    res.status(500).json({ error: "Failed to generate response" });
  }
};
