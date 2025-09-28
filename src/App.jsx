import React, { useState, useEffect } from "react";
import PopupPage from "./pages/PopupPage.jsx";
import MeetingPage from "./pages/MeetingPage.jsx";

export default function App() {
  const [page, setPage] = useState("meeting"); // "popup" | "meeting"
  const [meetingData, setMeetingData] = useState(null);
  const [cookieUserName, setCookieUserName] = useState(null);

  useEffect(() => {
    const toolbar = document.getElementById("toolbar");
    if (!toolbar) return;

    if (page === "popup") {
      Object.assign(toolbar.style, {
        top: "1vh",
        right: "5vh",
        left: "auto",
        transform: "none",
        width: "26%",
        height: "fit-content",
        borderRadius: "24px",
        boxShadow: "0 0 10px rgba(0,0,0,0.3)",
      });
    } else if (page === "meeting") {
      Object.assign(toolbar.style, {
        top: "0",
        left: "50%",
        right: "auto",
        transform: "translateX(-50%)",
        width: "35%",
        height: "50%",
        borderRadius: "24px",
        backgroundColor: "transparent",
        boxShadow: "none",
      });
    }
  }, [page]);

  
  return (
    <>
      {page === "popup" && (
        <PopupPage
          onStartMeeting={(data) => {
            setMeetingData(data); // data = { sourceLang, targetLang }
            setPage("meeting");
          }}
        />
      )}

      {page === "meeting"  && (
        <MeetingPage
          onBack={() => setPage("popup")}
        />
      )}
    </>
  );
}
