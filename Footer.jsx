import React from "react";

function Footer() {
  return (
    <>
      <style>{`
        .footer{
          background:#0f172a;
          color:white;
          padding:50px 8%;
          margin-top:50px;
        }

        .footer-container{
          display:flex;
          justify-content:space-between;
          flex-wrap:wrap;
          gap:30px;
        }

        .footer-box{
          flex:1;
          min-width:250px;
        }

        .footer-box h2,
        .footer-box h3{
          margin-bottom:15px;
          color:#38bdf8;
        }

        .footer-box p{
          line-height:1.8;
          color:#d1d5db;
        }

        .footer-box ul{
          list-style:none;
          padding:0;
        }

        .footer-box ul li{
          margin-bottom:10px;
        }

        .footer-box ul li a{
          color:#d1d5db;
          text-decoration:none;
          transition:0.3s;
        }

        .footer-box ul li a:hover{
          color:white;
        }

        .copyright{
          text-align:center;
          margin-top:35px;
          border-top:1px solid rgba(255,255,255,0.2);
          padding-top:20px;
          color:#cbd5e1;
        }

        @media(max-width:768px){
          .footer-container{
            flex-direction:column;
          }
        }
      `}</style>

      <footer className="footer" id="contact">

        <div className="footer-container">

          <div className="footer-box">
            <h2>AI Career Compass</h2>

            <p>
              An AI-inspired career guidance platform that analyzes resumes
              and suggests suitable career paths, companies, and skills
              to improve future opportunities.
            </p>
          </div>

          <div className="footer-box">
            <h3>Quick Links</h3>

            <ul>
              <li><a href="#home">Home</a></li>
              <li><a href="#about">About</a></li>
              <li><a href="#analyzer">Career Analyzer</a></li>
              <li><a href="#contact">Contact</a></li>
            </ul>
          </div>

          <div className="footer-box">
            <h3>Contact</h3>

            <p>Email: careercompass@example.com</p>
            <p>Phone: +91 9876543210</p>
            <p>Location: India</p>
          </div>

        </div>

        <div className="copyright">
          © 2026 AI Career Compass | Developed using React & JavaScript
        </div>

      </footer>
    </>
  );
}

export default Footer;