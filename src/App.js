import React, { useState } from "react";
import UploadPDF from "./Components/UploadPDF";
import ChatBox from "./Components/ChatBox";

function App() {
  const [isUploaded, setIsUploaded] = useState(false);

  const containerStyle = {
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
    minHeight: "100vh",
    background: "linear-gradient(135deg, #e0f7fa, #80deea)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    padding: "20px",
  };

  const cardStyle = {
    background: "#ffffff",
    padding: "30px",
    borderRadius: "15px",
    boxShadow: "0 4px 20px rgba(0,0,0,0.1)",
    maxWidth: "600px",
    width: "100%",
    transition: "all 0.3s ease-in-out",
  };

  const headingStyle = {
    fontSize: "2rem",
    fontWeight: "bold",
    color: "#00796b",
    textAlign: "center",
    marginBottom: "20px",
  };

  return (
    <div style={containerStyle}>
      <div style={cardStyle}>
        <h1 style={headingStyle}>📄 PDF RAG Chatbot</h1>
        {!isUploaded ? (
          <UploadPDF onUploadComplete={() => setIsUploaded(true)} />
        ) : (
          <ChatBox />
        )}
      </div>
    </div>
  );
}

export default App;
