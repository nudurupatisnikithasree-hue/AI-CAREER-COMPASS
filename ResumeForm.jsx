import React, { useState, useEffect } from "react";
import Results from "./Results";
import careerData from "../data/careerData";

function ResumeForm() {
  const [resume, setResume] = useState("");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const savedResume = localStorage.getItem("resume");

    if (savedResume) {
      setResume(savedResume);
    }
  }, []);

  const analyzeResume = () => {
    if (resume.trim() === "") {
      alert("Please paste your resume.");
      return;
    }

    localStorage.setItem("resume", resume);

    setLoading(true);

    setTimeout(() => {
      const text = resume.toLowerCase();

      let matched = null;

      for (let item of careerData) {
        const found = item.keywords.some((keyword) =>
          text.includes(keyword.toLowerCase())
        );

        if (found) {
          matched = item;
          break;
        }
      }

      if (matched) {
        setResult({
          summary: matched.summary,
          roles: matched.roles,
          companies: matched.companies,
          missingSkills: matched.missingSkills,
          skillsToLearn: matched.skillsToLearn,
          advice: matched.advice,
        });
      } else {
        setResult({
          summary: "No matching career profile found.",

          roles: ["General Career Guidance"],

          companies: ["Not Available"],

          missingSkills: [
            "Add more technical or professional skills"
          ],

          skillsToLearn: [
            "Mention projects",
            "Mention certifications",
            "Add internships",
          ],

          advice:
            "Your resume needs more details for accurate career recommendations.",
        });
      }

      setLoading(false);
    }, 2000);
  };

  return (
    <>
      <style>{`
      
      .resumeSection{
        background:#f8fbff;
        padding:80px 8%;
      }

      .resumeContainer{
        max-width:1000px;
        margin:auto;
        background:white;
        padding:40px;
        border-radius:15px;
        box-shadow:0 5px 15px rgba(0,0,0,0.1);
      }

      .resumeTitle{
        text-align:center;
        font-size:40px;
        color:#1d4ed8;
        margin-bottom:10px;
      }

      .resumeSubtitle{
        text-align:center;
        color:gray;
        margin-bottom:30px;
      }

      textarea{
        width:100%;
        height:300px;
        padding:20px;
        font-size:16px;
        border-radius:10px;
        border:1px solid #ccc;
        resize:none;
        outline:none;
      }

      textarea:focus{
        border-color:#2563eb;
      }

      .btnContainer{
        display:flex;
        justify-content:center;
        margin-top:30px;
      }

      .analyzeBtn{
        background:#2563eb;
        color:white;
        border:none;
        padding:15px 40px;
        font-size:18px;
        border-radius:8px;
        cursor:pointer;
      }

      .analyzeBtn:hover{
        background:#1d4ed8;
      }

      .loading{
        margin-top:25px;
        text-align:center;
        font-size:20px;
        color:#2563eb;
        font-weight:bold;
      }

      @media(max-width:768px){

        .resumeContainer{
          padding:20px;
        }

        .resumeTitle{
          font-size:30px;
        }

      }

      `}</style>

      <section id="analyzer" className="resumeSection">

        <div className="resumeContainer">

          <h1 className="resumeTitle">
            AI Career Analyzer
          </h1>

          <p className="resumeSubtitle">
            Paste your resume below and discover suitable career roles,
            companies, missing skills, and personalized career advice.
          </p>

          <textarea
            placeholder="Paste your complete resume here..."
            value={resume}
            onChange={(e) => setResume(e.target.value)}
          />

          <div className="btnContainer">
            <button
              className="analyzeBtn"
              onClick={analyzeResume}
            >
              Analyze Resume
            </button>
          </div>

          {loading && (
            <div className="loading">
              🤖 AI is analyzing your profile...
            </div>
          )}

        </div>

      </section>

      <Results result={result} />
    </>
  );
}

export default ResumeForm;