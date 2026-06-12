import React from "react";

function About() {
  return (
    <>
      <style>{`
        .about-container{
          min-height:90vh;
          padding:60px 8%;
          background:#f8fbff;
          display:flex;
          justify-content:center;
          align-items:center;
        }

        .about-card{
          max-width:900px;
          background:white;
          padding:50px;
          border-radius:15px;
          box-shadow:0 5px 15px rgba(0,0,0,0.1);
        }

        .about-card h1{
          text-align:center;
          color:#2563eb;
          margin-bottom:25px;
          font-size:42px;
        }

        .about-card p{
          font-size:18px;
          line-height:1.9;
          color:#555;
          text-align:justify;
          margin-bottom:20px;
        }

        .highlight{
          color:#2563eb;
          font-weight:bold;
        }

        @media(max-width:768px){

          .about-card{
            padding:25px;
          }

          .about-card h1{
            font-size:32px;
          }

          .about-card p{
            font-size:16px;
          }

        }
      `}</style>

      <section className="about-container">

        <div className="about-card">

          <h1>About AI Career Compass</h1>

          <p>
            <span className="highlight">AI Career Compass</span> is an
            intelligent career guidance platform designed to help students
            and job seekers discover suitable career opportunities based on
            their resumes and skills.
          </p>

          <p>
            The system analyzes the information provided in a resume and
            recommends suitable job roles, companies where the candidate has
            a higher chance of selection, missing skills that need
            improvement, and technologies that can increase salary potential
            and career growth.
          </p>

          <p>
            This project demonstrates how Artificial Intelligence concepts
            can be applied to career guidance by using resume analysis,
            keyword matching, and smart recommendation techniques to assist
            users in making informed career decisions.
          </p>

        </div>

      </section>
    </>
  );
}

export default About;