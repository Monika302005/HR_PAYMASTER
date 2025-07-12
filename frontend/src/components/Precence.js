import React from 'react'
import map from "../images/map.png"
function Precence() {
  return (
    <div style={styles.container}>
        <h2 style={styles.heading}>Global Presence</h2>
      <p style={styles.subheading}>
      Expanding our reach: Providing products and services to customers worldwide
      </p>
      <img src={map} width="100%" alt="map"/>
    </div>
  )
}

const styles = {
    container: {
      textAlign: "center",
      padding: "20px",
      marginTop:"2rem",
      backgroundColor: "#fff",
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
};
export default Precence
