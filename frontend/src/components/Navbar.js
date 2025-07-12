import React from 'react';
import s from "../images/logo.png";
import { Link } from "react-router-dom";
import logo1 from "../images/logo1.png"
function Navbar() {
  return (
    <nav
      className="navbar navbar-expand-lg navbar-dark"
      style={{
        backgroundColor: 'rgba(0, 0, 0, 0.8)',  // Darker background for contrast
        backdropFilter: 'blur(10px)',
        position: 'sticky',
        width: '100%',
        top: 0,
        zIndex: 999,
        transition: 'background-color 0.3s ease',
      }}
    >
      <div className="container-fluid">
        <a className="navbar-brand" href="#" aria-label="HR PayMaster Home">
          <img 
            src={logo1}
            alt="HR PayMaster Logo" 
            width="30" 
            height="20" 
            className="d-inline-block align-text-top me-2 img-fluid" 
          />
          HR PayMaster
        </a>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
          aria-controls="navbarNav"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-auto">
            <li className="nav-item">
              <a className="nav-link text-light" href="/" aria-label="Attendance and Leave">
                Home
              </a>
            </li>
            <li className="nav-item">
              <a className="nav-link text-light" href="/about" aria-label="Payroll Processing">
                About
              </a>
            </li>
            <li className="nav-item">
              <a className="nav-link text-light" href="/contact" aria-label="Tax and Compliance">
                Contact Us
              </a>
            </li>
            <li className="nav-item">
              <a className="nav-link text-light" href="/login" aria-label="Bank Integration">
                Login
              </a>
            </li>
            <li className="nav-item">
              <a className="nav-link text-light" href="/registration" aria-label="Reports and Analytics">
                Sign Up
              </a>
            </li>
            
          </ul>
        </div>
      </div>

     
    </nav>
  );
}

export default Navbar;
