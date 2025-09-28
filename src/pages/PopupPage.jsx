import React, { useState } from "react";
import "../styles/popup.css";

export default function PopupPage({ onStartMeeting }) {
  const [sourceLang, setSourceLang] = useState("en");
  const [targetLang, setTargetLang] = useState("vi");

  const handleStart = () => {
    // Chỉ truyền 2 ngôn ngữ sang MeetingPage
    onStartMeeting({ sourceLang, targetLang });
  };

  return (
    <div className="extension-container">
      <p className="agent_name">AI Dialogue Architect Agent</p>
      <div className="blue-glow"></div>

      <div className="section-card">
        <div className="section-title">Select Languages</div>

        <div className="input-group">
          <label htmlFor="sourceLang">Source Language</label>
          <select
            id="sourceLang"
            value={sourceLang}
            onChange={(e) => setSourceLang(e.target.value)}
          >
            <option value="vi">Vietnamese</option>
            <option value="en">English</option>
            <option value="fr">French</option>
            <option value="es">Spanish</option>
            <option value="de">German</option>
          </select>
        </div>

        <div className="input-group">
          <label htmlFor="targetLang">Target Language</label>
          <select
            id="targetLang"
            value={targetLang}
            onChange={(e) => setTargetLang(e.target.value)}
          >
            <option value="en">English</option>
            <option value="vi">Vietnamese</option>
            <option value="fr">French</option>
            <option value="es">Spanish</option>
            <option value="de">German</option>
          </select>
        </div>
      </div>

      <div className="btn-container">
        <button className="btn start" onClick={handleStart}>
          Start Translation
        </button>
      </div>
    </div>
  );
}
