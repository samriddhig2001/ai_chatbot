import { useState } from "react";
import { uploadDocument } from "../services/api";

function FileUpload() {
  const [file, setFile] = useState(null);
  const [status, setStatus] = useState("");
  const [loading, setLoading] = useState(false);

  const handleUpload = async () => {
    if (!file) {
      setStatus("Please select a file first.");
      return;
    }

    const formData = new FormData();
    formData.append("file", file);

    setLoading(true);
    setStatus("Uploading and processing...");

    try {
      const res = await uploadDocument(formData);
      setStatus(`✅ ${res.data.message} (${res.data.chunks} chunks stored)`);
      setFile(null);
    } catch (err) {
      setStatus("❌ Upload failed. Check your API keys and try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.container}>
      <h3>📄 Upload Document</h3>
      <input
        type="file"
        accept=".pdf,.txt"
        onChange={(e) => setFile(e.target.files[0])}
        style={styles.input}
      />
      <button onClick={handleUpload} disabled={loading} style={styles.button}>
        {loading ? "Processing..." : "Upload"}
      </button>
      {status && <p style={styles.status}>{status}</p>}
    </div>
  );
}

const styles = {
  container: { marginBottom: "2rem", padding: "1rem", border: "1px solid #ddd", borderRadius: "8px" },
  input: { display: "block", marginBottom: "0.5rem" },
  button: { padding: "0.5rem 1.2rem", cursor: "pointer", backgroundColor: "#4f46e5", color: "#fff", border: "none", borderRadius: "6px" },
  status: { marginTop: "0.5rem", color: "#555" },
};

export default FileUpload;
