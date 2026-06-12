import React from "react";

function Hero() {
  return (
    <section
      className="hero"
      id="home"
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        minHeight: "90vh",
        padding: "60px 8%",
        background: "linear-gradient(to right,#eef5ff,#dbeafe)",
        textAlign: "center",
      }}
    >
      <div>
        <h1
          style={{
            fontSize: "55px",
            color: "#0f172a",
            marginBottom: "20px",
          }}
        >
          Find Your <span style={{ color: "#2563eb" }}>Perfect Career</span> Path
        </h1>

        <p
          style={{
            fontSize: "20px",
            color: "#475569",
            lineHeight: "1.8",
            marginBottom: "30px",
          }}
        >
          Paste your resume and get intelligent recommendations about suitable
          job roles, companies, missing skills, and career improvement
          suggestions.
        </p>

        <button
          onClick={() =>
            document
              .getElementById("analyzer")
              ?.scrollIntoView({ behavior: "smooth" })
          }
          style={{
            background: "#2563eb",
            color: "white",
            border: "none",
            padding: "15px 35px",
            borderRadius: "8px",
            cursor: "pointer",
            fontSize: "18px",
          }}
        >
          Get Started
        </button>
      </div>
    </section>
  );
}

export default Hero;