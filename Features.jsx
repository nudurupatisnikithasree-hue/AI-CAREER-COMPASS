import React from "react";

function Features() {
  const features = [
    {
      title: "📄 Resume Analysis",
      description:
        "Analyzes the uploaded resume and extracts important skills and qualifications."
    },
    {
      title: "💼 Career Recommendations",
      description:
        "Suggests the most suitable job roles based on the candidate's profile."
    },
    {
      title: "🏢 Company Suggestions",
      description:
        "Recommends companies where the candidate has a better chance of getting selected."
    },
    {
      title: "📈 Missing Skills Detection",
      description:
        "Identifies important skills that are missing from the resume."
    },
    {
      title: "📚 Learning Suggestions",
      description:
        "Provides technologies and skills to learn for better packages and career growth."
    },
    {
      title: "🤖 AI-Based Guidance",
      description:
        "Uses intelligent matching logic to provide personalized career advice."
    }
  ];

  return (
    <>
      <style>{`
        .features-page{
          min-height:100vh;
          padding:60px 8%;
          background:#f8fbff;
        }

        .features-title{
          text-align:center;
          font-size:42px;
          color:#2563eb;
          margin-bottom:50px;
        }

        .features-grid{
          display:grid;
          grid-template-columns:repeat(auto-fit,minmax(300px,1fr));
          gap:25px;
        }

        .feature-card{
          background:white;
          padding:30px;
          border-radius:15px;
          box-shadow:0 5px 15px rgba(0,0,0,0.1);
          transition:0.3s;
        }

        .feature-card:hover{
          transform:translateY(-5px);
        }

        .feature-card h2{
          color:#1d4ed8;
          margin-bottom:15px;
          font-size:24px;
        }

        .feature-card p{
          color:#555;
          line-height:1.8;
          font-size:17px;
        }
      `}</style>

      <section className="features-page">

        <h1 className="features-title">
          Key Features
        </h1>

        <div className="features-grid">

          {features.map((item, index) => (
            <div className="feature-card" key={index}>
              <h2>{item.title}</h2>
              <p>{item.description}</p>
            </div>
          ))}

        </div>

      </section>
    </>
  );
}

export default Features;