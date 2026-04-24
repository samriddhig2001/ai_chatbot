import FileUpload from "../components/FileUpload";
import ChatBox from "../components/ChatBox";

function Home() {
  return (
    <div style={styles.container}>
      <h1 style={styles.title}>🧠 AI Knowledge Chat</h1>
      <p style={styles.subtitle}>Upload a PDF or text file, then ask questions about it using AI.</p>
      <FileUpload />
      <ChatBox />
    </div>
  );
}

const styles = {
  container: { maxWidth: "800px", margin: "2rem auto", padding: "1rem", fontFamily: "sans-serif" },
  title: { fontSize: "2rem", marginBottom: "0.25rem" },
  subtitle: { color: "#666", marginBottom: "1.5rem" },
};

export default Home;
