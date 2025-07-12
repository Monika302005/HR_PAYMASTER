import React, { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import backgroundImage from '../images/bg-17.avif'; 

function EditProfile() {
  const [uid, setUid] = useState("");
  const id  = localStorage.getItem('user'); // Getting ID from route params
  const navigate = useNavigate();

  const [editFirstname, setEditFirstname] = useState("");
  const [editLastname, setEditLastname] = useState("");
  const [editEmail, setEditEmail] = useState("");

  const getUser = async () => {
    const response = await fetch(`http://localhost:8000/${id}`);
    if (response.ok) {
      const data = await response.json();
      setEditFirstname(data.firstname);
      setEditLastname(data.lastname);
      setEditEmail(data.email);
    }
  };

  const validate = () => {
    const user = localStorage.getItem('user');
    if (!user) {
      navigate('/Login');
    } else {
      setUid(user);
    }
  };

  useEffect(() => {
    validate();
    getUser();
  }, []);

  const handleUpdate = async (e) => {
    e.preventDefault();
    const updatedData = {
      firstname: editFirstname,
      lastname: editLastname,
      email: editEmail,
    };

    const response = await fetch(`http://localhost:8000/${uid}`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(updatedData),
    });

    if (response.ok) {
      navigate(`/userdash`);
    } else {
      alert("Failed to update profile.");
    }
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

  const formContainerStyle = {
    background: "rgba(33, 37, 41, 0.9)", 
    padding: "40px",
    borderRadius: "10px",
    boxShadow: "0 4px 15px rgba(255, 255, 255, 0.2)", 
    width: "90%",
    maxWidth: "420px",
    maxHeight: '450px',
    height: "63%",
    color: "white",
  };

  return (
    <div style={pageStyle}>
      <div style={formContainerStyle}>
        <h3 className="text-center mb-4">Edit Profile</h3>
        <form onSubmit={handleUpdate}>
          <div className="mb-3">
            <label htmlFor="firstname" className="form-label">First Name</label>
            <input
              type="text"
              className="form-control"
              id="firstname"
              value={editFirstname}
              onChange={(e) => setEditFirstname(e.target.value)}
              required
            />
          </div>
          <div className="mb-3">
            <label htmlFor="lastname" className="form-label">Last Name</label>
            <input
              type="text"
              className="form-control"
              id="lastname"
              value={editLastname}
              onChange={(e) => setEditLastname(e.target.value)}
              required
            />
          </div>
          <div className="mb-3">
            <label htmlFor="email" className="form-label">Email</label>
            <input
              type="email"
              className="form-control"
              id="email"
              value={editEmail}
              onChange={(e) => setEditEmail(e.target.value)}
              required
            />
          </div>
          <button type="submit" className="btn btn-secondary w-100 mt-2">Save Changes</button>
        </form>
      </div>
    </div>
  );
}

export default EditProfile;
