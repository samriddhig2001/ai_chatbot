import mongoose from "mongoose";

const docSchema = new mongoose.Schema(
  {
    content: {
      type: String,
      required: true,
    },
    embedding: {
      type: [Number],
      required: true,
    },
    filename: {
      type: String,
      default: "",
    },
  },
  { timestamps: true }
);

export default mongoose.model("Document", docSchema);
