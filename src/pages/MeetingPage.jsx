// meetingpage.jsx
import React, { useEffect, useState, useRef } from "react";
import "../styles/meeting.css";
import ChatUI from "../component/ChatUI";

export default function Meeting({ meetingData, onBack, cookieUserName }) {
  const [currentSpeech, setCurrentSpeech] = useState({});
  const [meetingLog, setMeetingLog] = useState([]);
  const [lastFinalizedWords, setLastFinalizedWords] = useState({});
  const [speakingUsers, setSpeakingUsers] = useState({});
  const [chatMessages, setChatMessages] = useState([
    {
      speaker: "Agent",
      text: `Hello! I can help you translate.`,
      isAgent: true,
      isTemp: false,
    },
  ]);
  const [chatHistory, setChatHistory] = useState([]);
  const [agentTyping, setAgentTyping] = useState(false);
  const liveRef = useRef(null);
  const decodedCookieEmail = decodeURIComponent(cookieUserName);

  const SPEAKER_TIMEOUT = 2000;
  const speakerTimers = useRef({});

  function isMySpeech(speaker) {
    return speaker === "You" || speaker === "Bạn";
  }

  const getDeltaText = (speaker, newText) => {
    const oldText = lastFinalizedWords[speaker]?.join(" ") || "";
    if (!oldText) return newText;
    if (newText.startsWith(oldText)) return newText.slice(oldText.length).trim();
    return newText;
  };

  useEffect(() => {
    if (liveRef.current) liveRef.current.scrollTop = liveRef.current.scrollHeight;
  }, [currentSpeech, meetingLog]);

  useEffect(() => {
    const handleMessage = (message) => {
    
      if (message.type !== "LIVE_TRANSCRIPT") return;

      const { action, speaker, finalized, currentSpeech: liveSpeech } = message.payload;

      if (action === "update_live" && liveSpeech) {
        setCurrentSpeech((prev) => {
          const updated = { ...prev };
          Object.entries(liveSpeech).forEach(([spk, text]) => {
            const deltaText = getDeltaText(spk, text);
            if (deltaText) updated[spk] = deltaText;
            if (!isMySpeech(spk)) setSpeakingUsers((prev) => ({ ...prev, [spk]: true }));
          });
          return updated;
        });
      }

      if (action === "finalize" && finalized) {
        setMeetingLog((prev) => {
          const newLogEntry = `${speaker}: "${finalized}"`;
          if (prev.includes(newLogEntry)) return prev;
          const updatedLog = [...prev, newLogEntry];
              const normalizedSpeaker = isMySpeech(speaker) ? "You" : speaker;

            setChatMessages((prevMsgs) => [...prevMsgs, { speaker, text: finalized }]);
if (!isMySpeech(speaker)) {
      setSpeakingUsers((prev) => ({ ...prev, [speaker]: false }));
    }          
          return updatedLog;
        });

        setCurrentSpeech((prev) => {
          const updated = { ...prev };
          delete updated[speaker];
          return updated;
        });

        setLastFinalizedWords((prev) => ({
          ...prev,
          [speaker]: [...(prev[speaker] || []), ...finalized.split(/\s+/)],
        }));
      }if (action === "finalize" && finalized) {
  setMeetingLog((prev) => {
    const newLogEntry = `${speaker}: "${finalized}"`;
    if (prev.includes(newLogEntry)) return prev;
    const updatedLog = [...prev, newLogEntry];

    // chuẩn hóa speaker nếu là của bạn
    const normalizedSpeaker = isMySpeech(speaker) ? "You" : speaker;

    setChatMessages((prevMsgs) => [
      ...prevMsgs,
      { speaker: normalizedSpeaker, text: finalized }
    ]);

    if (!isMySpeech(speaker)) {
      setSpeakingUsers((prev) => ({ ...prev, [speaker]: false }));
    }

    return updatedLog;
  });

  setCurrentSpeech((prev) => {
    const updated = { ...prev };
    delete updated[speaker];
    return updated;
  });

  setLastFinalizedWords((prev) => ({
    ...prev,
    [speaker]: [...(prev[speaker] || []), ...finalized.split(/\s+/)],
  }));
}

    };

    chrome.runtime.onMessage.addListener(handleMessage);
    return () => chrome.runtime.onMessage.removeListener(handleMessage);
  }, []);

  return (
    <div className="meeting-wrapper">
      <div className="meeting-log-container">
        {meetingLog.map((log, i) => (
          <div key={i}>{log}</div>
        ))}
      </div>

      <div ref={liveRef}>
        {Object.entries(currentSpeech).map(([speaker, text]) => {
          const deltaText = getDeltaText(speaker, text);
          return deltaText ? (
            <div key={speaker}>
              <b>{speaker}:</b> {deltaText}
            </div>
          ) : null;
        })}
      </div>

      <ChatUI
        messages={chatMessages}
        onClose={onBack}

        userEmail={decodedCookieEmail}
        
      />
    </div>
  );
}
