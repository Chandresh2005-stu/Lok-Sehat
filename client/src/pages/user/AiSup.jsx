import React, { useState, useRef, useEffect } from "react";

const AiSup = () => {
  const [messages, setMessages] = useState([
    {
      sender: "bot",
      text: "Hello! I am your AI health assistant. How can I help you today?",
    },
  ]);
  const [input, setInput] = useState("");
  const messagesEndRef = useRef(null);

  // Auto scroll
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMessage = { sender: "user", text: input };
    setMessages((prev) => [...prev, userMessage]);

    const currentInput = input;
    setInput("");

    try {
      const response = await fetch("http://localhost:8000/symptoms", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ message: currentInput }),
      });

      const data = await response.json();

      const botMessage = {
        sender: "bot",
        text: data.reply,
      };

      setMessages((prev) => [...prev, botMessage]);
    } catch (error) {
      console.error("Error:", error);

      setMessages((prev) => [
        ...prev,
        {
          sender: "bot",
          text: "Server error. Please make sure AI server is running.",
        },
      ]);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") handleSend();
  };

  return (
    <div className="ai-container">
      <div className="ai-header">AI Health Assistant</div>

      {/* Medical Disclaimer */}
      <p style={{ color: "red", fontSize: "12px", padding: "5px" }}>
        This AI tool provides general health information only. 
        Please consult a qualified doctor for medical advice.
      </p>

      <div className="ai-messages">
        {messages.map((msg, index) => (
          <div
            key={index}
            className={`ai-message ${
              msg.sender === "user" ? "user-msg" : "bot-msg"
            }`}
          >
            {msg.text}
          </div>
        ))}
        <div ref={messagesEndRef}></div>
      </div>

      <div className="ai-input-area">
        <input
          type="text"
          placeholder="Describe your symptoms..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyPress}
        />
        <button onClick={handleSend}>Send</button>
      </div>
    </div>
  );
};

export default AiSup;
