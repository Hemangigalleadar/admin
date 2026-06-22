import React from "react";

export default function SpeechToText() {
  const startListening = () => {
    const recognition =
      new window.webkitSpeechRecognition();

    recognition.onresult = (event) => {
      alert(event.results[0][0].transcript);
    };

    recognition.start();
  };

  return (
    <div className="text-center mt-5">
      <button
        className="btn btn-danger"
        onClick={startListening}
      >
        <i className="bi bi-mic-fill"></i> Speak
      </button>
    </div>
  );
}