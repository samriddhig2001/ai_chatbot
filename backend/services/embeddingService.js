import axios from "axios";

export const getEmbedding = async (text) => {
  const res = await axios.post(
    "https://api-inference.huggingface.co/models/sentence-transformers/all-MiniLM-L6-v2",
    { inputs: text },
    {
      headers: {
        Authorization: `Bearer ${process.env.HF_API_KEY}`,
        "Content-Type": "application/json",
      },
    }
  );

  // HF returns array of embeddings; grab the first one
  return res.data[0];
};
