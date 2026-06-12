import React from "react";

function Results({ result }) {
  if (!result) return null;

  return (
    <>
      <style>{`

      .results-section{
        width:90%;
        max-width:1200px;
        margin:50px auto;
      }

      .results-title{
        text-align:center;
        font-size:40px;
        color:#1e3a8a;
        margin-bottom:40px;
      }

      .cards-container{
        display:grid;
        grid-template-columns:repeat(auto-fit,minmax(300px,1fr));
        gap:25px;
      }

      .card{

        background:white;
        border-radius:15px;
        padding:25px;
        box-shadow:0 5px 15px rgba(0,0,0,0.1);
        transition:0.3s;

      }

      .card:hover{
        transform:translateY(-5px);
      }

      .card h2{

        color:#2563eb;
        margin-bottom:15px;

      }

      .card ul{

        padding-left:20px;

      }

      .card li{

        margin-bottom:8px;

      }

      .summary{

        line-height:1.8;

      }

      `}</style>

      <section className="results-section">

        <h1 className="results-title">
          AI Career Analysis
        </h1>

        <div className="cards-container">

          <div className="card">
            <h2>📄 Resume Summary</h2>

            <p className="summary">
              {result.summary}
            </p>
          </div>

          <div className="card">
            <h2>💼 Recommended Roles</h2>

            <ul>
              {result.roles.map((role, index) => (
                <li key={index}>{role}</li>
              ))}
            </ul>
          </div>

          <div className="card">
            <h2>🏢 Suitable Companies</h2>

            <ul>
              {result.companies.map((company, index) => (
                <li key={index}>{company}</li>
              ))}
            </ul>
          </div>

          <div className="card">
            <h2>📈 Missing Skills</h2>

            <ul>
              {result.missingSkills.map((skill, index) => (
                <li key={index}>{skill}</li>
              ))}
            </ul>
          </div>

          <div className="card">
            <h2>📚 Skills to Learn</h2>

            <ul>
              {result.skillsToLearn.map((skill, index) => (
                <li key={index}>{skill}</li>
              ))}
            </ul>
          </div>

          <div className="card">
            <h2>💡 Career Advice</h2>

            <p className="summary">
              {result.advice}
            </p>
          </div>

        </div>

      </section>
    </>
  );
}

export default Results;