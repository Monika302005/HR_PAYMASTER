import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Sidenav from "../components/Sidenav";
import img from "../images/b-5.jpg";
import Topnav from "../components/Topnav";

function ViewSal() {
  const [uid, setUid] = useState("");
  const navigate = useNavigate();
  const [sall, setSall] = useState([]);

  const getsal = async () => {
    try {
        console.log(`http://localhost:8000/sal/getsal/${uid}`);
      const response = await fetch(`http://localhost:8000/sal/getsal/${uid}`);
      const data = await response.json();
      if (data.msg === "Success") {
        setSall(data.sal);
        console.log(data.sal);
      }
    } catch (error) {
      console.error("Error fetching queries:", error);
    }
  };

  const truncateText = (text, maxLength) => {
    if (!text) return "";
    if (text.length > maxLength) {
      return `${text.substring(0, maxLength)}...`;
    }
    return text;
  };

  const validate = () => {
    const storedUser = localStorage.getItem("user");
    if (!storedUser) {
      navigate("/Login");
    } else {
      setUid(storedUser);
    }
  };

  useEffect(() => {
    validate();
  }, []);

  useEffect(() => {
    if (uid) {
      getsal();
    }
  }, [uid]);

  const tableStyle = {
    background: "rgba(33, 37, 41, 0.85)",
    borderRadius: "10px",
    boxShadow: "0 4px 15px rgba(255, 255, 255, 0.2)",
    color: "white",
    padding: "2%",
    maxWidth: "90%",
    maxHeight: "80%",
    overflowY: "auto",
    boxSizing: "border-box",
  };

  const headerStyle = {
    color: "#fff",
    padding: "10px",
    fontSize: "1.2rem",
    fontWeight: "bold",
    textAlign: "center",
  };

  return (
    <div className="w-100" style={{ height: "100vh", overflowX: "hidden" }}>
      {/* Top Nav */}
      <div className="row" style={{ height: "7%", backgroundColor: "#343a40", position: "relative" }}>
        <div className="col-12 text-center text-light py-2" style={{ marginLeft: "2rem" }}>
          <div className="d-lg-block d-none mt-3">
            <Topnav />
          </div>
          <button
            className="btn btn-light d-md-none"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#sidenavCollapse"
            aria-expanded="false"
            aria-controls="sidenavCollapse"
            style={{
              background: "transparent",
              border: "none",
              position: "absolute",
              top: "50%",
              right: "1rem",
              transform: "translateY(-50%)",
            }}
          >
            <div className="hamburger-icon">
              <div className="line"></div>
              <div className="line"></div>
              <div className="line"></div>
            </div>
          </button>
        </div>
      </div>

      {/* Content Area */}
      <div className="row" style={{ height: "93%" }}>
        {/* Sidebar */}
        <div className="col-12 col-md-2 p-0 d-md-block d-none" style={{ backgroundColor: "#757575", height: "100%", overflow: "hidden" }}>
          <Sidenav />
        </div>
        <div className="col-12 col-md-2 p-0 d-md-none">
          <div className="collapse" id="sidenavCollapse" style={{ backgroundColor: "#626262" }}>
            <Sidenav />
          </div>
        </div>

        {/* Main Content */}
        <div
          className="col-12 col-md-10 p-0"
          style={{
            backgroundImage: `url(${img})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            backgroundRepeat: "no-repeat",
            height: "100%",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <div className="col-md-8 col-lg-6 p-4" style={tableStyle}>
            <h3 className="text-center mb-4" style={headerStyle}>
              Pending Queries
            </h3>
            <div className="table-responsive">
              <table className="table table-hover table-light table-striped">
                <thead className="thead-dark">
                  <tr>
                    <th>S.No</th>
                    <th>Salary</th>
                    <th>Month</th>
                    <th>Date</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {sall?.length > 0 ? (
                    sall.map((e, index) => (
                      <tr key={index}>
                        <td>{index + 1}</td>
                        <td>{e.salary || "N/A"}</td>
                        <td>{e.month || "N/A"}</td>
                        <td>{truncateText(e.date || "No description", 50)}</td>
                        <td>
                         {e.status==="u"?"Proccessing":"Sendend"}
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan="5" className="text-center">
                        No queries found
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>

      {/* Hamburger CSS */}
      <style>{`
        .hamburger-icon {
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          width: 24px;
          height: 18px;
        }
        .hamburger-icon .line {
          background-color: white;
          height: 3px;
          width: 100%;
          border-radius: 3px;
        }
      `}</style>
    </div>
  );
}

export default ViewSal;
