import React from 'react';
import './About.css'; 
import about from "../images/about.jpg"

const About = () => {
  return (
    <div className="about-section container">
      <div className="row align-items-center">
        <div className="col-md-6 mb-4 mb-md-0">
          <img src={about} className="img-fluid" alt="About Us" />
        </div>
        <div className="col-md-6">
          <h2 className="fw-semibold">About Us</h2>
          <p className="fs-5 fw-normal">
          The primary objective of the HR PayMaster is to automate the monthly salary calculation process, considering the attendance of employees and a myriad of tax and deduction components. The system ensures accuracy and transparency in financial transactions by integrating secured registration and login facilities for both employees and administrators.
            <br />
            The HR PayMaster system involves three primary entities:
            <br />
	Employees
<br />
	Administrators
<br />
	Tax Authorities

           
          </p>
          <a href="/about" className="btn btn-outline-dark fw-bold" style={{color: "#f04e23"}}>
            View More
          </a>
        </div>
      </div>
    </div>
  );
};

export default About;
