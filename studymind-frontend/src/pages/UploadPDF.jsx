import { useState } from "react";
import API from "../services/api";
import "./UploadPDF.css";

function UploadPDF() {

  const [file, setFile] = useState(null);
  const [questions, setQuestions] = useState("");
  const [loading, setLoading] = useState(false);
  const [fileInputKey, setFileInputKey] = useState(Date.now());

  const [chatQuestion, setChatQuestion] = useState("");
  const [chatAnswer, setChatAnswer] = useState("");

  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
  };

  const handleUpload = async () => {

    if (!file) {
      alert("Please select a PDF first");
      return;
    }

    const formData = new FormData();
    formData.append("file", file);

    try {

      setLoading(true);

      const response = await API.post(
        "/api/upload",
        formData
      );

      setQuestions(response.data);

    } catch (error) {

      console.error(error);
      alert("Upload Failed");

    } finally {

      setLoading(false);

    }
  };

  const handleClear = () => {

    setQuestions("");
    setChatAnswer("");
    setChatQuestion("");
    setFile(null);

    setFileInputKey(Date.now());

  };

  const handleAskAI = async () => {

    if (!chatQuestion.trim()) {
      alert("Please enter a question");
      return;
    }

    try {

      const response = await API.post(
        "/api/chat",
        {
          question: chatQuestion
        }
      );

      setChatAnswer(response.data);

    } catch (error) {

      console.error(error);
      alert("AI Chat Failed");

    }
  };

  return (
    <div className="container">

      <nav className="navbar">
        <h2>🧠 StudyMind AI</h2>
      </nav>

      <div className="card">

        <h1>StudyMind AI</h1>

        <p className="subtitle">
          Upload PDFs and generate AI-powered questions
        </p>

        <div className="stats">
          <div>📄 PDF Upload</div>
          <div>🤖 Gemini AI</div>
          <div>❓ Question Generator</div>
        </div>

        <div className="upload-section">

          <input
            key={fileInputKey}
            type="file"
            accept=".pdf"
            onChange={handleFileChange}
          />

          <button onClick={handleUpload}>
            {loading ? "Generating..." : "Upload PDF"}
          </button>

          <button
            className="clear-btn"
            onClick={handleClear}
          >
            Clear
          </button>

        </div>

        {file && (
          <p className="filename">
            Selected File: {file.name}
          </p>
        )}

        <div className="questions-box">

          <h2>Generated Questions</h2>

          {questions &&
            questions.split("\n").map((q, index) => {

              if (!q.trim()) return null;

              return (
                <div
                  key={index}
                  className="question-card"
                >
                  {q}
                </div>
              );
            })
          }

        </div>

        <div className="chat-section">

          <h2>💬 Chat With PDF</h2>

          <input
            type="text"
            className="chat-input"
            placeholder="Ask something about the uploaded PDF..."
            value={chatQuestion}
            onChange={(e) =>
              setChatQuestion(e.target.value)
            }
          />

          <button onClick={handleAskAI}>
            Ask AI
          </button>

          {chatAnswer && (
            <div className="answer-box">
              {chatAnswer}
            </div>
          )}

        </div>

      </div>

    </div>
  );
}

export default UploadPDF;