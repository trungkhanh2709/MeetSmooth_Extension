import React, { useEffect, useRef } from "react";
import "../styles/chat.css";

export default function ChatUI({ messages, onClose }) {
  const chatRef = useRef(null);

  useEffect(() => {
    if (chatRef.current) {
      chatRef.current.scrollTop = chatRef.current.scrollHeight;
    }
  }, [messages]);

  return (
    <div className="chat-ui">
      <div className="timer-container">
        <div className="timer-and-text">
          <div className="record-button">
            <div className="outer-circle"></div>
            <div className="inner-circle"></div>
          </div>
          
        </div>
        <p className="agent-text">Họp với chả hành</p>
        <button className="close-btn" onClick={onClose}>
          <span className="line line1"></span>
          <span className="line line2"></span>
        </button>
      </div>

      <div className="chat-container" ref={chatRef}>
        {messages.map((msg, i) => (
          <div
            key={i}
            className={`chat-message ${
              msg.speaker === "You" || msg.speaker === "Bạn"
                ? "user-right"
                : "user-left"
            }`}
          >
            <b>{msg.speaker}:</b> {msg.text}
          </div>
        ))}
      </div>
    </div>
  );
}
