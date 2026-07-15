import "./App.css";
import { useRef, useState } from "react";
import { s3 } from "./aws";
import { PutObjectCommand } from "@aws-sdk/client-s3";

function App() {
  const fileInput = useRef();

  const [selectedFile, setSelectedFile] = useState(null);
  const [preview, setPreview] = useState("");
  const [status, setStatus] = useState("");

  const uploadFile = async (file) => {
    if (!file) return;

    setSelectedFile(file);
    setPreview(URL.createObjectURL(file));
    setStatus("Uploading...");

    try {
      const command = new PutObjectCommand({
        Bucket: import.meta.env.VITE_BUCKET_NAME,
        Key: file.name,
        Body: file,
        ContentType: file.type,
      });

      await s3.send(command);

      setStatus("✅ Image Uploaded Successfully!");
    } catch (err) {
  console.error("FULL ERROR:", err);
  console.error("NAME:", err.name);
  console.error("MESSAGE:", err.message);
  console.error("STACK:", err.stack);

  setStatus("❌ Upload Failed");
}
  };

  return (
    <div className="app">

      <div className="blob blob1"></div>
      <div className="blob blob2"></div>

      {/* Navbar */}

      <nav className="navbar">
        <div className="logo">
          ☁️ ServerlessAI
        </div>

        <div className="nav-links">
          <a href="#">Features</a>
          <a href="#">Architecture</a>
          <a href="#">Workflow</a>
          <a href="#">About</a>
        </div>

        <button className="login-btn">
          Login
        </button>
      </nav>

      {/* Hero */}

      <section className="hero">

        <span className="tag">
          AWS Lambda + Amazon S3
        </span>

        <h1>
          Serverless Image
          <br />
          <span>Intelligence</span>
        </h1>

        <p>
          Upload an image and let AWS Lambda automatically process it using
          Event Driven Serverless Computing.
        </p>

        <div className="hero-buttons">

          <button
            className="primary"
            onClick={() => fileInput.current.click()}
          >
            Upload Image
          </button>

          <button className="secondary">
            View Architecture
          </button>

        </div>

      </section>

      {/* Upload Card */}

      <section className="upload-card">

        <h2>📤 Upload Image</h2>

        <div className="drop-area">

          <div className="upload-icon">
            ☁️
          </div>

          <h3>Drag & Drop</h3>

          <p>
            or click below to choose an image
          </p>

          <button
            onClick={() => fileInput.current.click()}
          >
            Choose Image
          </button>

          <input
            ref={fileInput}
            type="file"
            accept="image/*"
            hidden
            onChange={(e) => uploadFile(e.target.files[0])}
          />

          {preview && (
            <div style={{ marginTop: "25px" }}>
              <img
                src={preview}
                alt="preview"
                style={{
                  width: "280px",
                  borderRadius: "20px",
                  boxShadow: "0 20px 50px rgba(0,0,0,.2)"
                }}
              />
            </div>
          )}

          {selectedFile && (
            <p
              style={{
                marginTop: "15px",
                fontWeight: "600"
              }}
            >
              {selectedFile.name}
            </p>
          )}

          {status && (
            <h3
              style={{
                marginTop: "20px",
                color:
                  status.includes("Success")
                    ? "#28a745"
                    : status.includes("Uploading")
                    ? "#7C5CFF"
                    : "#ff3b30",
              }}
            >
              {status}
            </h3>
          )}

        </div>

      </section>

      {/* Workflow */}

      <section className="workflow">

        <h2>How Serverless Works</h2>

        <div className="flow">

          <div className="box">
            💻
            <h3>Browser</h3>
          </div>

          <div className="arrow">➜</div>

          <div className="box">
            🪣
            <h3>Amazon S3</h3>
          </div>

          <div className="arrow">➜</div>

          <div className="box">
            ⚡
            <h3>AWS Lambda</h3>
          </div>

          <div className="arrow">➜</div>

          <div className="box">
            📊
            <h3>CloudWatch</h3>
          </div>

          <div className="arrow">➜</div>

          <div className="box">
            📂
            <h3>Output Bucket</h3>
          </div>

        </div>

      </section>

      {/* Features */}

      <section className="features">

        <div className="feature">

          <h3>⚡ Event Driven</h3>

          <p>
            Lambda executes automatically whenever an image is uploaded.
          </p>

        </div>

        <div className="feature">

          <h3>📈 Auto Scaling</h3>

          <p>
            AWS automatically scales from one user to millions.
          </p>

        </div>

        <div className="feature">

          <h3>💰 Pay As You Go</h3>

          <p>
            You only pay when the function executes.
          </p>

        </div>

      </section>

      {/* Footer */}

      <footer>

        <h2>Built using AWS Serverless Architecture</h2>

        <p>
          Amazon S3 • AWS Lambda • CloudWatch • Event Driven Computing
        </p>

      </footer>

    </div>
  );
}

export default App;