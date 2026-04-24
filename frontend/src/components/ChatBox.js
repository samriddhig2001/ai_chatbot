import { useState } from "react";
import { sendQuery } from "../services/api";

function ChatBox() {
  const [query, setQuery] = useState("");
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);

  const handleSend = async () => {
    if (!query.trim()) return;

    const userMessage = { role: "user", text: query };
    setMessages((prev) => [...prev, userMessage]);
    setQuery("");
    setLoading(true);

    try {
      const res = await sendQuery(query);
      const botMessage = { role: "bot", text: res.data.answer };
      setMessages((prev) => [...prev, botMessage]);
    } catch (err) {
      setMessages((prev) => [
        ...prev,
        { role: "bot", text: "❌ Error fetching response. Please try again." },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div style={styles.container}>
      <h3>💬 Ask a Question</h3>

      <div style={styles.messageBox}>
        {messages.length === 0 && (
          <p style={styles.placeholder}>Upload a document above, then ask anything about it.</p>
        )}
        {messages.map((msg, i) => (
          <div key={i} style={msg.role === "user" ? styles.userMsg : styles.botMsg}>
            <strong>{msg.role === "user" ? "You" : "AI"}:</strong> {msg.text}
          </div>
        ))}
        {loading && <div style={styles.botMsg}><em>Thinking...</em></div>}
      </div>

      <div style={styles.inputRow}>
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Ask a question about your document..."
          style={styles.input}
        />
        <button onClick={handleSend} disabled={loading} style={styles.button}>
          Send
        </button>
      </div>
    </div>
  );
}

const styles = {
  container: { padding: "1rem", border: "1px solid #ddd", borderRadius: "8px" },
  messageBox: { minHeight: "200px", maxHeight: "400px", overflowY: "auto", marginBottom: "1rem", padding: "0.5rem", backgroundColor: "#f9f9f9", borderRadius: "6px" },
  placeholder: { color: "#aaa", textAlign: "center", marginTop: "4rem" },
  userMsg: { margin: "0.5rem 0", padding: "0.5rem 0.8rem", backgroundColor: "#e0e7ff", borderRadius: "6px", textAlign: "right" },
  botMsg: { margin: "0.5rem 0", padding: "0.5rem 0.8rem", backgroundColor: "#fff", border: "1px solid #e2e8f0", borderRadius: "6px" },
  inputRow: { display: "flex", gap: "0.5rem" },
  input: { flex: 1, padding: "0.5rem 0.8rem", borderRadius: "6px", border: "1px solid #ccc", fontSize: "1rem" },
  button: { padding: "0.5rem 1.2rem", cursor: "pointer", backgroundColor: "#4f46e5", color: "#fff", border: "none", borderRadius: "6px" },
};

export default ChatBox;
