import React from "react";
import Navbar from "./Navbar";
import Footer from "./Footer";
import About from "./About";
import video from "../images/HRpaymaster.mp4";
import core from "../images/core.png";
import m1 from "../images/spi@.png";
import m2 from "../images/spi@2.png";

function Company() {
  return (
    <>
      <Navbar />
      <div className="row mx-auto mt-5 mb-5" style={{paddingTop:'7%'}}>
        <div className="col-md-5 ms-auto">
          <h1>Overview</h1>
          <p>
          HR PayMaster is a comprehensive payroll management system designed to streamline salary processing, employee benefits management, tax calculations, and compliance reporting for organizations. The system ensures accuracy, efficiency, and transparency in payroll operations while reducing manual efforts and human errors.
          </p>
          <p>
            The primary objective of the HR PayMaster is to automate the monthly salary calculation process, considering the attendance of employees and a myriad of tax and deduction components. The system ensures accuracy and transparency in financial transactions by integrating secured registration and login facilities for both employees and administrators.
          </p>
        </div>
        <div className="col-md-5 me-auto">
          <video className="w-100" controls>
            <source src={video} type="video/mp4" />
            Your browser does not support the video tag.
          </video>
        </div>
      </div>
      <About />
      <div
        className="row mx-auto pt-5 pb-5"
        style={{ backgroundColor: "#EEEEEE" }}
      >
        <div className="col-md-3 ms-auto">
          <div className="card" style={{ border: "1px solid #ccc" }}>
            <div
              className="card-header"
              style={{ backgroundColor: "red", color: "white" }}
            >
              Mission
            </div>
            <div className="card-body">
               PayMaster offers an HR Support Center that provides 24/7 access to resources like handbook templates, policy libraries, job descriptions, and federal and state law alerts. Their HR On-Demand service grants unlimited consultations with HR professionals, assisting businesses in navigating employment law compliance and employee relations. 
               In summary, PayMaster's mission in HR services is to empower businesses with flexible, comprehensive, and user-friendly solutions that streamline HR processes, ensure compliance, and support organizational growth.
            </div>
          </div>
        </div>
        <div className="col-md-3">
          <img src={core} className="w-100" alt="core values" />
        </div>
        <div className="col-md-3 me-auto">
          <div className="card" style={{ border: "1px solid #ccc" }}>
            <div
              className="card-header"
              style={{ backgroundColor: "red", color: "white" }}
            >
              Vision
            </div>
            <div className="card-body">
              We shall provide the entire range of Fall Protection Equipment to
              the Global market through sustained efforts in R&D, manufacturing
              under cost effective, safe & systematic processes. We will reach
              out to Customer in more than 100 countries across the globe
              providing prompt and effective services to them. We shall provide
              a full range of Personal Protective Equipment to our Customers
              serving the needs of the Workers in India. We shall equip the
              Workers in every part of India exposed to various hazards at their
              working environment, with complete knowledge on Personal Safety.
            </div>
          </div>
        </div>
      </div> 
      
     

      <Footer />
    </>
  );
}

export default Company;
