import React, { useState, useRef } from "react";
import "./App.css";

function App() {
  const [showVideo, setShowVideo] = useState(false);
  const [showVariation, setShowVariation] = useState(false);
  const [showContent, setShowContent] = useState(false);
  const [showConversation, setShowConversation] = useState(false);
  const [showQuiz, setShowQuiz] = useState(false);

  const videoRef = useRef(null);

  const startChapter = () => {
    setShowVideo(true);
    setTimeout(() => videoRef.current.play(), 300);
  };

  const onVideoEnd = () => setShowVariation(true);

  return (
    <div className="container">

      {/* MAIN TITLE */}
      <h2 className="section-title">Demo React App</h2>

      {/* START BUTTON */}
      {!showVideo && (
        <button className="btn btn-blue" onClick={startChapter}>
          Start Chapter 1
        </button>
      )}

      {/* VIDEO SECTION */}
      {showVideo && (
        <div className="card">
          <h3 className="section-title section-small">Animated Video</h3>

          <div className="video-container">
            <video
              ref={videoRef}
              controls
              onEnded={onVideoEnd}
            >
              <source src="/your-video.mp4" type="video/mp4" />
            </video>
          </div>
        </div>
      )}

      {/* VARIATION 1 BUTTON */}
      {showVariation && (
        <button className="btn btn-orange" onClick={() => setShowContent(true)}>
          Variation 1
        </button>
      )}

      {/* CONTENT SECTION */}
      {showContent && (
        <div className="card">
          <h3 className="section-title section-small">Chapter 1 Content</h3>

          <p>Read the Chapter 1 content and understand the concept.</p>

          <button className="btn btn-green" onClick={() => setShowConversation(true)}>
            Start Conversation
          </button>
        </div>
      )}

      {/* CONVERSATION SECTION */}
      {showConversation && (
        <div className="card">
          <h3 className="section-title section-small">Conversation Section</h3>

          <p>
            You got 70% in this conversation. Great job!<br />
            Now you are eligible to take the quiz.
          </p>

          <button className="btn btn-red" onClick={() => setShowQuiz(true)}>
            Next
          </button>
        </div>
      )}

      {/* QUIZ SECTION */}
      {showQuiz && (
        <div className="quiz-section">
          <h3 className="section-title section-small">H5P Quiz</h3>

          <div className="h5p-wrapper">
            <iframe
              src="https://logiqgen.h5p.com/content/1292754262168285607/embed"
              width="100%"
              height="500"
              frameBorder="0"
              allowFullScreen
            ></iframe>
          </div>
        </div>
      )}

    </div>
  );
}

export default App;
