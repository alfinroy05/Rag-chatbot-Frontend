import React, { useState } from "react";
import axios from "axios";

const ChatBox = () => {
  const [query, setQuery] = useState("");
  const [messages, setMessages] = useState([]);

  const sendMessage = async () => {
    if (!query.trim()) return;

    setMessages((prev) => [...prev, { sender: "You", text: query }]);
    setQuery("");

    try {
      const res = await axios.post("http://127.0.0.1:5000/chat", { query });
      setMessages((prev) => [...prev, { sender: "Bot", text: res.data.answer }]);
    } catch (err) {
      console.error(err);
      alert("Error fetching answer");
    }
  };

  return (
    <div>
      <h2>Chat with your PDF</h2>
      <div style={{ height: "200px", overflowY: "auto", border: "1px solid #ccc", padding: "10px" }}>
        {messages.map((msg, i) => (
          <p key={i}><strong>{msg.sender}:</strong> {msg.text}</p>
        ))}
      </div>
      <input
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Ask something..."
      />
      <button onClick={sendMessage}>Send</button>
    </div>
  );
};

export default ChatBox;
