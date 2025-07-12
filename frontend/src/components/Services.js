import React from "react";
import s1 from "../images/s1.jpg";
import s2 from "../images/s2.png";
import s3 from "../images/s3.jpg";

const Services = () => {
  return (
    <div style={styles.container}>
      <h2 style={styles.heading}>Entities Involved</h2>
      <p style={styles.subheading}>
The HR PayMaster system involves three primary entities:
      </p>
      <div className="mx-auto" style={styles.cardsContainer}>
        <div  style={styles.card}>
          <img
            src={s2}
            alt="Authorized Service Centres"
            style={styles.image}
          />
          <h3>	Employees</h3>
          <p style={styles.cardText}>
          	Submit attendance records to ensure precise salary computation.
	Provide leave details to manage deductions and maintain leave balances.
	Access the system to view and download monthly salary statements.

          </p>
          <a href="#" style={styles.link}>Read More</a>
        </div>

        <div style={styles.card}>
          <img
            src={s3}
            alt="Training & Consultancy"
            style={styles.image}
          />
          <h3>	Administrators</h3>
          <p style={styles.cardText}>
          	Create, modify, or deactivate employee records as per organizational updates.
	Oversee and validate attendance and leave submissions by employees.
	Configure tax parameters and deduction settings in compliance with legal requirements.

          </p>
          <a href="#" style={styles.link}>Read More</a>
        </div>

        <div style={styles.card}>
          <img
            src={s1}
            alt="Mobile Demo Van"
            style={styles.image}
          />
          <h3>	Tax Authorities</h3>
          <p style={styles.cardText}>
         	Define and communicate applicable tax regulations for payroll processing.
Work with payroll administrators to verify the accuracy of tax deductions.
	Cross-check tax submissions for compliance with governmental policies

          </p>
          <a href="#" style={styles.link}>Read More</a>
        </div>
      </div>
    </div>
  );
};

const styles = {
  container: {
    textAlign: "center",
    padding: "20px",
    marginTop:"2rem",
    backgroundColor: "#f0f0f0",
    fontFamily: "Arial, sans-serif",
  },
  heading: {
    fontSize: "32px",
    marginBottom: "10px",
    fontWeight:"bold"
  },
  subheading: {
    fontSize: "18px",
    color: "#666",
    marginBottom: "40px",
  },
  cardsContainer: {
    display: "flex",
    width:"80%",
    justifyContent: "space-around",
    flexWrap: "wrap",
  },
  card: {
    width: "300px",
    padding: "20px",
    boxShadow: "0px 0px 15px rgba(0, 0, 0, 0.1)",
    marginBottom: "20px",
    textAlign: "left",
  },
  image: {
    width: "100%",
    height: "auto",
    marginBottom: "15px",
  },
  cardText: {
    fontSize: "16px",
    color: "#333",
    marginBottom: "15px",
  },
  link: {
    color: "#f04e23",
    textDecoration: "none",
    fontWeight: "bold",
  },
};

export default Services;
