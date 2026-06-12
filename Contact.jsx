import React from "react";

function Contact() {
  return (
    <>
      <style>{`
        .contact-page{
          min-height:100vh;
          background:#f8fbff;
          display:flex;
          justify-content:center;
          align-items:center;
          padding:50px 8%;
        }

        .contact-card{
          width:100%;
          max-width:700px;
          background:white;
          padding:40px;
          border-radius:15px;
          box-shadow:0 5px 15px rgba(0,0,0,0.1);
          text-align:center;
        }

        .contact-card h1{
          color:#2563eb;
          margin-bottom:20px;
          font-size:42px;
        }

        .contact-card p{
          color:#555;
          font-size:18px;
          line-height:1.8;
          margin-bottom:15px;
        }

        .contact-info{
          margin-top:30px;
        }

        .contact-info h3{
          color:#1d4ed8;
          margin-bottom:10px;
        }

        .contact-info p{
          margin:8px 0;
        }

        @media(max-width:768px){

          .contact-card{
            padding:25px;
          }

          .contact-card h1{
            font-size:32px;
          }

          .contact-card p{
            font-size:16px;
          }

        }
      `}</style>

      <section className="contact-page">

        <div className="contact-card">

          <h1>Contact Us</h1>

          <p>
            Have questions or suggestions about AI Career Compass?
            Feel free to reach out to us.
          </p>

          <div className="contact-info">

            <h3>Email</h3>
            <p>careercompass@example.com</p>

            <h3>Phone</h3>
            <p>+91 9876543210</p>

            <h3>Location</h3>
            <p>Hyderabad, India</p>

          </div>

        </div>

      </section>
    </>
  );
}

export default Contact;