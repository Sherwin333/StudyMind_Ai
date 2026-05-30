import { useEffect } from "react";
import { Link } from "react-router-dom";
import API from "../services/api";

function Home() {

  useEffect(() => {
    API.get("/health")
      .then((res) => {
        console.log("Backend Status:", res.data);
      })
      .catch((err) => {
        console.error(err);
      });
  }, []);

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#020617",
        color: "white",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        textAlign: "center",
      }}
    >
      <h1
        style={{
          fontSize: "4rem",
          marginBottom: "10px",
        }}
      >
        🧠 StudyMind AI
      </h1>

      <p
        style={{
          color: "#cbd5e1",
          fontSize: "18px",
          marginBottom: "30px",
        }}
      >
        Upload PDFs and Generate AI-Powered Questions
      </p>

      <Link to="/upload">
        <button
          style={{
            background: "#2563eb",
            color: "white",
            border: "none",
            padding: "14px 28px",
            borderRadius: "10px",
            fontSize: "16px",
            cursor: "pointer",
            fontWeight: "bold",
          }}
        >
          🚀 Start Generating Questions
        </button>
      </Link>
    </div>
  );
}

export default Home;