import React from "react";
import Navbar from "./Navbar";
import Footer from "./Footer";
import Services from "./Services";
import service from "../images/service-4.jpg";
import service1 from "../images/service-1.jpg";

const ServiceNav = () => {
  const styles = {
    page: {
      padding: "20px",
      fontFamily: "Arial, sans-serif",
    },
    hiddensection: {
   backgroundColor: "#f4f4f4",
        padding: "50px 20px",
     
        paddingTop: "9%",
      },
    heroSection1: {
      textAlign: "center",
      backgroundColor: "#f4f4f4",
      padding: "50px 20px",
      marginBottom: "20px",
     paddingTop:'9%'
    },
    heroSection2: {
      textAlign: "center",
      backgroundColor: "#fff",
      padding: "50px 20px",
      marginBottom: "20px",
      
    },
    heroTitle: {
      fontSize: "36px",
      color: "#d2232a",
    },
    section: {
      marginBottom: "40px",
    },
    sectionTitle: {
      fontSize: "28px",
      color: "#d2232a",
      marginBottom: "20px",
    },
    paragraph: {
      fontSize: "16px",
      lineHeight: "1.5",
      color: "#333",
    },
    serviceIcons: {
      display: "flex",
      justifyContent: "space-around",
      marginTop: "20px",
      border: "1px solid black",
    },
    serviceIcon: {
      textAlign: "center",
      width: "30%",
    },
    serviceIconImage: {
      maxWidth: "100%",
      height: "auto",
      marginBottom: "10px",
    },
    technicalSupportTitle: {
      fontSize: "24px",
      marginBottom: "15px",
    },
    technicalSupportImage: {
      width: "100%",
      height: "auto",
      borderRadius: "5px",
      marginTop: "20px",
    },
    grid: {
      display: "grid",
      gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))",
      gap: "25px",
      marginLeft: "10px",
      marginTop: "4rem",
      marginRight: "10px",
    },
    gridItem: {
      backgroundColor: "#f9f9f9",
      padding: "20px",
      borderRadius: "5px",
      boxShadow: "0px 0px 10px rgba(0, 0, 0, 0.1)",
    },
    gridItemTitle: {
      fontSize: "20px",
      color: "#d2232a",
      marginBottom: "10px",
    },
    gridItemText: {
      fontSize: "16px",
      margin: "5px 0",
    },
  };

  return (
    <>
      <Navbar />
      <div className="d-lg-none d-sm-block" style={styles.hiddensection}>
      </div>
      <div style={styles.heroSection1}>
        <h1 style={styles.heroTitle}>Authorised Service Centres</h1>
      </div>
      <div className="row mx-auto mt-2 mb-5 text-justify">
        <div className="col-md-5 ms-auto">
          <h1>Overview</h1>
          <p>
          Hr PayMaster is a leading global occupational safety brand with a vast
            portfolio of over 3500 certified products conforming to multiple
            national and international standards and export our safety solutions
            to over 100 nations.
          </p>
          <p>
            Our team of over 4200 professionals have been relentlessly
            developing, testing, and evaluating products, earning Hr PayMaster a
            reputation as one of the finest global companies that provide
            world-class personal protective equipment (PPE), fall protection
            solutions and fixed-line systems. Lorem ipsum dolor sit amet
            consectetur adipisicing elit. Maxime ab est, nisi fugiat, delectus
            eum mollitia ducimus in reiciendis placeat ipsa totam fugit minus
            inventore odit! Modi sint magni ad! Iste, tenetur mollitia. Rem
            nulla maxime laboriosam facere, nemo distinctio ducimus neque saepe
            harum atque, suscipit laborum totam. Dolores, veniam magni repellat
            necessitatibus voluptatem ex. Vitae asperiores aperiam animi
            recusandae. Dolorum deserunt minima dolor Enim nostrum eligendi obcaecati nobis! Ea quaerat, esse
            recusandae porro deleniti nemo tempora quia! A, praesentium veniam
            autem alias labore voluptatum repellat doloremque? Deleniti mollitia
            nam minima dolorem quia odio corrupti inventore ducimus ut ipsam?
            Beyond business, we are a responsible brand that values empowering
            people, uplifting society and enriching the environment.
          </p>
        </div>
        <div className="col-md-5 me-auto">
          <img src={service} width="100%" height="100%" alt="overview" />
        </div>
      </div>

      <Services />
      <div style={styles.heroSection2}>
        <h1 style={{ color: "black" }}>Hr PayMaster Service Centres</h1>
      </div>
      <h5 className="col-md-10 ms-auto me-auto">
      Hr PayMaster Service Centres have been established all over India to increase
        the reach and to provide convenient after-sales services to our valuable
        customers.
      </h5>
      <div style={styles.grid}>
        <div style={styles.gridItem}>
          <h3 style={styles.gridItemTitle}>
            Softpro India Pvt. Ltd.
          </h3>
          <p style={styles.gridItemText}>
            E-17, Sector 8 Kapoorthala, Aliganj- 226006, Uttar Pradesh
          </p>
          <p style={styles.gridItemText}>+91 9899875667</p>
          <p style={styles.gridItemText}>nikhil@arrestos.in</p>
        </div>
        <div style={styles.gridItem}>
          <h3 style={styles.gridItemTitle}>Jaipur - Innopix India</h3>
          <p style={styles.gridItemText}>
          Near New Hanuman Temple, Sector 8 Kapoorthala, Aliganj- 226006, Uttar Pradesh

          </p>
          <p style={styles.gridItemText}>+91 9783002322</p>
          <p style={styles.gridItemText}>info@innopix.in</p>
        </div>
        <div style={styles.gridItem}>
          <h3 style={styles.gridItemTitle}>
            Lucknow - Falltec Safety Solutions
          </h3>
          <p style={styles.gridItemText}>
            E-69/188, Parking No. 4, Transport Nagar, Lucknow - 226012, Uttar
            Pradesh
          </p>
          <p style={styles.gridItemText}>+91 9889181545</p>
          <p style={styles.gridItemText}>falltec154@outlook.com</p>
        </div>
        <div style={styles.gridItem}>
          <h3 style={styles.gridItemTitle}>Jaipur - Innopix India</h3>
          <p style={styles.gridItemText}>
            29-32, Ground Floor, Green Avenue, Chitrakoot Road, Near Ross Gadaam
            Meenakshi, Jaipur - 302021, Rajasthan
          </p>
          <p style={styles.gridItemText}>+91 9783002322</p>
          <p style={styles.gridItemText}>info@innopix.in</p>
        </div>
      </div>
      <div style={styles.heroSection2}>
        <h1 style={{ color: "black" }}>Benefits Of Inspection</h1>
      </div>
      <div style={styles.grid}>
        <div style={styles.gridItem}>
          <h4 style={styles.gridItemTitle}>
            Increasing the life span of the product being used
          </h4>
          <p style={styles.paragraph}>
            Implementing preventive maintenance to prolong the product’s
            lifespan and maximize its value.
          </p>
        </div>
        <div style={styles.gridItem}>
          <h4 style={styles.gridItemTitle}>
            Building goodwill for the company and employers
          </h4>
          <p style={styles.paragraph}>
            Delivering exceptional after-sales support, prompt customer service,
            and reliable warranties to faster trust and loyalty.
          </p>
        </div>
        <div style={styles.gridItem}>
          <h4 style={styles.gridItemTitle}>
            Solving loss of tools and relevant equipment
          </h4>
          <p style={styles.paragraph}>
            Maintaining accurate inventory records, implementing tracking
            systems, and providing efficient replacement processes to mitigate
            tool and equipment loss.
          </p>
        </div>
        <div style={styles.gridItem}>
          <h4 style={styles.gridItemTitle}>
            Methods to increase the life of the product being used
          </h4>
          <p style={styles.paragraph}>
            Implementing preventive maintenance to prolong the product’s
            lifespan and maximize its value.
          </p>
        </div>
        <div style={styles.gridItem}>
          <h4 style={styles.gridItemTitle}>
            Providing the right product for employees builds trust in them
          </h4>
          <p style={styles.paragraph}>
            Offering personalized product recommendations and tailored solutions
            to meet the specific needs and preferences of employees, which
            establishes confidence and trust.
          </p>
        </div>
        <div style={styles.gridItem}>
          <h4 style={styles.gridItemTitle}>Ensuring accident-free working</h4>
          <p style={styles.paragraph}>
            Conducting regular safety inspections and providing training to
            minimize workplace accidents and ensure employee well-being.
          </p>
        </div>
        <div style={styles.gridItem}>
          <h4 style={styles.gridItemTitle}>
            Addressing loss of tools and relevant equipment
          </h4>
          <p style={styles.paragraph}>
            Maintaining accurate inventory records, implementing tracking
            systems, and providing efficient replacement processes to mitigate
            tool and equipment loss.
          </p>
        </div>
        <div style={styles.gridItem}>
          <h4 style={styles.gridItemTitle}>Increasing productivity</h4>
          <p style={styles.paragraph}>
            Optimizing product performance through timely repairs, upgrades, and
            technical support, enabling employees to work efficiently and meet
            their objectives.
          </p>
        </div>
      </div>

      <div className="row mx-auto mt-5 mb-5 text-justify">
        <div className="col-md-5 ms-auto">
          <h1>Karam Available for 24 Hours </h1>
          <p>
            Hr PayMaster is a leading global occupational safety brand with a vast
            portfolio of over 3500 certified products conforming to multiple
            national and international standards and export our safety solutions
            to over 100 nations.
          </p>
          <p>
            Our team of over 4200 professionals have been relentlessly
            developing, testing, and evaluating products, earning KARAM a
            reputation as one of the finest global companies that provide
            world-class personal protective equipment (PPE), fall protection
            solutions and fixed-line systems. Beyond business, we are a
            responsible brand that values empowering people, uplifting society
            and enriching the environment.
          </p>
        </div>
        <div className="col-md-5 me-auto ">
          <img src={service1} width="100%" alt="service" />
        </div>
      </div>
      <Footer />
    </>
  );
};

export default ServiceNav;
