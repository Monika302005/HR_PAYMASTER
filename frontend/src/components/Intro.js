import React from 'react';
import { Link } from 'react-router-dom';
import s1 from "../images/s12.png";
import s2 from "../images/s123.png";
import s3 from "../images/s1232.png";
import s4 from "../images/s1233.png";
import { FaNewspaper } from "react-icons/fa6";
import { FaShoppingCart } from "react-icons/fa";

function Intro() {
  return (
    <>
      <div style={{ overflowX: 'hidden', backgroundColor: "#FFFFFF", paddingTop: '7%' }}>
        <div className="row bg-light text-dark ">
          <div className="col-sm-4 ms-auto ">
            <div style={{ width: '90%', marginLeft: "10%", marginTop: "10%" }}>
              <h1 style={styles.heading}>
                   
           <span style={styles.highlight}>HR PayMaster</span>{" "}
                
              </h1>
              <p style={styles.subHeading}>
              It is a comprehensive payroll management system designed to streamline salary processing, employee benefits management, tax calculations, and compliance reporting for organizations. 
              </p>
              

             <Link to="/Learn">
  <button className="learn-more-button" style={styles.learnmorebutton}>
    Learn More
  </button>
</Link>

              
            </div>
          </div>

          <div className="col-sm-5 mx-auto" style={{ margin: '5%' }}>
            <div
              id="carouselExampleDark"
              className="carousel carousel-dark slide m-auto"
              data-bs-ride="carousel"
            >
              <div className="carousel-inner">
                <div className="carousel-item active" data-bs-interval="10000">
                  <img src={s1} className="d-block w-100" alt="..." />
                </div>
                <div className="carousel-item" data-bs-interval="2000">
                  <img src={s2} className="d-block w-100" alt="..." />
                </div>
                <div className="carousel-item" data-bs-interval="1000">
                  <img src={s3} className="d-block w-100" alt="..." />
                </div>
                <div className="carousel-item">
                  <img src={s4} className="d-block w-100" alt="..." />
                </div>
              </div>
              <button
                className="carousel-control-prev"
                type="button"
                data-bs-target="#carouselExampleDark"
                data-bs-slide="prev"
              >
                <span className="carousel-control-prev-icon" aria-hidden="true"></span>
                <span className="visually-hidden">Previous</span>
              </button>
              <button
                className="carousel-control-next"
                type="button"
                data-bs-target="#carouselExampleDark"
                data-bs-slide="next"
              >
                <span className="carousel-control-next-icon" aria-hidden="true"></span>
                <span className="visually-hidden">Next</span>
              </button>
            </div>
          </div>

          {/* Social media icons */}
          <div className="col-sm-1 mr-auto mt-5 mb-auto d-lg-block d-none">
            <a href="https://www.facebook.com/Hr PayMastersafetyproducts/" target="_blank" rel="noopener noreferrer">
              <p className="fa-brands fs-4 fa-facebook border mt-5 p-2 rounded-circle" style={{color:"red"}}></p>
            </a>
            <br />
            <a href="https://x.com/Hr PayMaster_india" target="_blank" rel="noopener noreferrer">
              <p className="fa-brands fs-4 fa-twitter border p-2 rounded-circle" style={{color:"red"}}></p>
            </a>
            <br />
            <a href="https://www.instagram.com/Hr PayMaster_safety/" target="_blank" rel="noopener noreferrer">
              <p className="fa-brands fs-4 fa-instagram border p-2 rounded-circle" style={{color:"red"}}></p>
            </a>
            <br />
            <a href="https://www.linkedin.com/company/Hr PayMaster/" target="_blank" rel="noopener noreferrer">
              <p className="fa-brands fs-4 fa-linkedin border p-2 rounded-circle" style={{color:"red"}}></p>
            </a>
            <br />
            <a href="https://www.youtube.com/channel/UCaqIglxwt9USY0j-7bZomjQ" target="_blank" rel="noopener noreferrer">
              <p className="fa-brands fs-4 fa-youtube border p-2 rounded-circle" style={{color:"red"}}></p>
            </a>
            <br />
          </div>
        </div>
      </div>
      {/* Next section */}
      
    </>
  );
}

const styles = {
  heading: {
    fontFamily: "Arial",
    fontSize: "67px",
    fontWeight: "600",
  },
  highlight: {
    textDecoration: "underline",
    textDecorationColor: "#EC3237",
  },
  subHeading: {
    fontSize: "18px",
    marginTop: "30px",
  },
  learnmorebutton: {
    backgroundColor: "#EC3237",
    color: "#fff",
    padding: "10px ",
    border: "2px solid white",
    borderRadius: "20px",
    cursor: "pointer",
    width: "155px",
    marginTop: "20px",
    transition: "background-color 0.3s ease-in-out",
  },
  iconcontainer: {
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
    padding: "18px",
    backgroundColor: "#000",
    color: "#fff",
    border: "1px solid #fff",
    marginRight: "20px",
  },
  iconcontainer1: {
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
    padding: "18px",
    backgroundColor: "#EC3237",
    color: "#fff",
    border: "1px solid #fff",
    marginRight: "20px",
  },
  icon: {
    fontSize: "32px",
    marginBottom: "10px",
    marginRight: "15px",
  },
};

export default Intro;
