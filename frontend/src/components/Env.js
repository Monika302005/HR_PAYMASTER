import React from "react";
import env1 from "../images/env1.jpg";
import env2 from "../images/env2.jpg";
import env3 from "../images/env3.jpg";

const Env = () => {
  return (
    <div style={styles.container}>
      <h2 style={styles.heading}>Environmental Social & Governance</h2>
      <p style={styles.subheading}>
        Committed to fostering a safer, sustainable future for everyone
      </p>
      <div style={styles.cardsContainer}>
        <div style={styles.card}>
          <img
            src={env1}
            alt="Supporting Education and Development"
            style={styles.image}
          />
          <h5>HR PayMaster Volunteers Supporting Education and Development at Udyat Kheda Primary School</h5>
          <p style={styles.cardText}>
            At HR PayMaster, we believe in giving back to the community. As part of our CSR initiatives our...
          </p>
        </div>

        <div style={styles.card}>
          <img
            src={env2}
            alt="Make a Difference for Children"
            style={styles.image}
          />
          <h5>HR PayMaster Volunteers Make a Difference for Children with Retinoblastoma</h5>
          <p style={styles.cardText}>
            HR PayMaster volunteers, in association with Koshika Foundation, recently facilitated a visit to Dr....
          </p>
        </div>

        <div style={styles.card}>
          <img
            src={env3}
            alt="Saves Water with Innovation"
            style={styles.image}
          />
          <h5>HR PayMaster Saves Water with Innovation</h5>
          <p style={styles.cardText}>
            At HR PayMaster, we believe in responsible resource management. That is why we are excited to share our...
          </p>
        </div>
      </div>
      <button style={styles.button}>View More</button>
    </div>
  );
};

const styles = {
  container: {
    textAlign: "center",
    padding: "20px",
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
    justifyContent: "center",
    gap: "20px",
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
  button: {
    marginTop: "20px",
    padding: "10px 20px",
    backgroundColor: "#f04e23",
    color: "#fff",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
  },
};

export default Env;
