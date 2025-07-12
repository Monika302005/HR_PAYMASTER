import React, { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import backgroundImage from '../images/b-5.jpg'; 
import Sidenav from "./Sidenav";

function EditQuery() {
  const { id} = useParams();
  
  const navigate = useNavigate();

  const [editDepartment, setEditDepartment] = useState("");
  const [editSubject, setEditSubject] = useState("");
  const [editDescription, setEditDescription] = useState("");

  useEffect(() => {
    if (!id) {
      // console.error("Query ID is missing");
      alert("Query ID is missing");
      return;
    }
    
    const getQuery = async () => {
      try {
      
        
        const response = await fetch(`http://localhost:8000/getquery/${id}`);
      
        
        if (response.ok) {
          const data = await response.json();
          setEditDepartment(data.result.department);
          setEditSubject(data.result.subject);
          setEditDescription(data.result.description);
        } else {
          console.error("Failed to fetch query details.");
        }
      } catch (error) {
        console.error("Error fetching query:", error);
      }
    };

    getQuery();
  }, [id]);

  const handleUpdate = async (e) => {
    e.preventDefault();
    const updatedData = {
      department: editDepartment,
      subject: editSubject,
      description: editDescription,
    };
  
    try {
      const response = await fetch(`http://localhost:8000/updatequery/${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(updatedData),
      });
  
      if (response.ok) {
        const result = await response.json();
        navigate(`/viewpenquery`);
      } else {
        // console.error("Failed to update query.");
        alert("Failed to update query");
      }
    } catch (error) {
      alert("Error updating query");
      // console.error("Error updating query:", error);
    }
  };
  

  const formStyle = {
    background: "rgba(33, 37, 41, 0.85)",
    borderRadius: "10px",
    boxShadow: "0 4px 15px rgba(255, 255, 255, 0.2)",
    color: "white",
    padding: "2%",
    maxWidth: "90%",
    height: '520px',
    maxHeight: "78.7%",
    overflowY: "auto",
    boxSizing: "border-box",
  };

  const pageStyle = {
    backgroundImage: `url(${backgroundImage})`,
    backgroundSize: "cover",
    backgroundPosition: "center",
    height: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
  };

  return (
    <div className="w-100" style={{ height: '100vh', overflowX: 'hidden' }}>
      <div className="row" style={{ height: "7%", backgroundColor: "#343a40", position: 'relative' }}>
        <div className="col-12 text-center text-light py-2">
          <button className="btn btn-light d-md-none" type="button" data-bs-toggle="collapse" data-bs-target="#sidenavCollapse" aria-expanded="false" aria-controls="sidenavCollapse" style={{
            background: 'transparent',
            border: 'none',
            position: 'absolute',
            top: '50%',
            right: '1rem',
            transform: 'translateY(-50%)'
          }}>
            <div className="hamburger-icon">
              <div className="line"></div>
              <div className="line"></div>
              <div className="line"></div>
            </div>
          </button>
        </div>
      </div>

      <div className="row" style={{ height: "93%" }}>
        <div className="col-12 col-md-2 p-0 d-md-block d-none" style={{ backgroundColor: "#757575", height: "100%" }}>
          <Sidenav />
        </div>
        <div className="col-12 col-md-2 p-0 d-md-none">
          <div className="collapse" id="sidenavCollapse" style={{ backgroundColor: "#626262" }}>
            <Sidenav />
          </div>
        </div>

        <div className="col-12 col-md-10 p-0" style={{
          backgroundImage: `url(${backgroundImage})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
          height: "100%",
          display: "flex",
          justifyContent: "center",
          alignItems: "center"
        }}>
          <div className="col-md-8 col-lg-6 p-4" style={formStyle}>
            <h3 className="text-center mb-4">Edit Query</h3>
            <form onSubmit={handleUpdate}>
              <div className="mb-3">
                <label htmlFor="department" className="form-label">Select Department</label>
                <select
                  className="form-control"
                  style={{ backgroundColor: "#495057", color: "white" }}
                  id="department"
                  value={editDepartment}
                  onChange={(e) => setEditDepartment(e.target.value)}
                >
                  <option value="" style={{ backgroundColor: "#495057", color: "white" }}>
                    Select department
                  </option>
                  <option value="IT">IT</option>
                  <option value="Accounts">Accounts</option>
                  <option value="Management">Management</option>
                  <option value="Sales">Sales</option>
                </select>
              </div>
              <div className="mb-3">
                <label htmlFor="subject" className="form-label">Enter your subject</label>
                <input
                  type="text"
                  className="form-control"
                  placeholder="Enter your subject"
                  value={editSubject}
                  style={{ backgroundColor: "#495057", color: "white" }}
                  onChange={(e) => setEditSubject(e.target.value)}
                />
              </div>
              <div className="mb-3">
                <label htmlFor="description" className="form-label">Describe your problem</label>
                <textarea
                  className="form-control"
                  rows="5"
                  placeholder="Describe problem"
                  value={editDescription}
                  style={{ backgroundColor: "#495057", color: "white" }}
                  onChange={(e) => setEditDescription(e.target.value)}
                />
              </div>
              <button
                type="submit"
                className="btn btn-primary"
                style={{ width: '100%' }}
              >
                Save Changes
              </button>
            </form>
          </div>
        </div>
      </div>

      <style>
        {`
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
          @media (max-width: 767px) {
            .col-md-8 {
              width: 80% !important;
            }
          }
        `}
      </style>
    </div>
  );
}

export default EditQuery;
