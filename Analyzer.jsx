import React from "react";
import ResumeForm from "../components/ResumeForm";

function Analyzer() {
  return (
    <>
      <style>{`
        .analyzer-page{
          min-height:100vh;
          background:#f8fbff;
          padding:40px 0;
        }
      `}</style>

      <div className="analyzer-page">
        <ResumeForm />
      </div>
    </>
  );
}

export default Analyzer;