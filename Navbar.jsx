import React from "react";
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <>
      <style>{`
        *{
          margin:0;
          padding:0;
          box-sizing:border-box;
        }

        .navbar{
          display:flex;
          justify-content:space-between;
          align-items:center;
          padding:18px 60px;
          background:#0f172a;
          position:sticky;
          top:0;
          z-index:1000;
        }

        .logo{
          color:white;
          font-size:28px;
          font-weight:bold;
        }

        .nav-links{
          display:flex;
          gap:30px;
          list-style:none;
        }

        .nav-links a{
          text-decoration:none;
          color:white;
          font-size:17px;
          transition:0.3s;
        }

        .nav-links a:hover{
          color:#38bdf8;
        }

        @media(max-width:768px){

          .navbar{
            flex-direction:column;
            padding:20px;
          }

          .nav-links{
            margin-top:15px;
            gap:15px;
            flex-wrap:wrap;
            justify-content:center;
          }

        }
      `}</style>

      <nav className="navbar">
        <div className="logo">
          AI Career Compass
        </div>

        <ul className="nav-links">
          <li>
            <Link to="/">Home</Link>
          </li>

          <li>
            <Link to="/about">About</Link>
          </li>

          <li>
            <Link to="/features">Features</Link>
          </li>

          <li>
            <Link to="/analyzer">Career Analyzer</Link>
          </li>

          <li>
            <Link to="/contact">Contact</Link>
          </li>
        </ul>
      </nav>
    </>
  );
}

export default Navbar;