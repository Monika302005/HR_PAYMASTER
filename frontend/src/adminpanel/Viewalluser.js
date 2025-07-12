import React, { useEffect, useState } from "react";
import Adminsidenav from "../components/Adminsidenav";
import img from "../images/b-5.jpg";
import Adminnav from "../components/Adminnav";
import { useNavigate } from "react-router-dom";

function Viewalluser() {
  const [users, setUsers] = useState([]);
  const [usercount, setUsercount] = useState(0);
  const navigate = useNavigate();
  // Function to fetch all users
  const fetchUsers = async () => {
    try {
      const response = await fetch("http://localhost:8000/");
      const data = await response.json();
      setUsers(data);
      setUsercount(data.length);
    } catch (error) {
      // alert("Error fetching users")
      console.error("Error fetching users:", error);
    }
  };
  const validate = ()=>{
    const storedUser = localStorage.getItem('useradmin');
    if (!storedUser) {
      navigate('/Adminlogin');
    } 
  }


  useEffect(() => {
    validate();
    fetchUsers();
  }, []);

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
    textAlign: "center"
  };

  return (
    <div className="w-100" style={{ height: '100vh', overflowX: "hidden" }}>
      <div className="row" style={{ height: "10%", backgroundColor: "#343a40", position: 'relative' }}>
      <div className="col-12 text-light py-2" style={{marginLeft:'2rem'}}>
      <div className="d-lg-block d-none mt-3 "><Adminnav/></div>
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

      <div className="row" style={{ height: "90%" }}>
        <div className="col-12 col-md-2 p-0 d-md-block d-none" style={{ backgroundColor: "#757575", height: "100%", overflow: "hidden" }}>
          <Adminsidenav usercount={usercount} />
        </div>
        <div className="col-12 col-md-2 p-0 d-md-none">
          <div className="collapse" id="sidenavCollapse" style={{ backgroundColor: "#626262" }}>
            <Adminsidenav usercount={usercount} />
          </div>
        </div>

        <div className="col-12 col-md-10 p-0" style={{
          backgroundImage: `url(${img})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
          height: "100%",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
        }}>
          <div className="col-md-10 table-responsive mx-auto p-2 my-auto" style={tableStyle}>
            <h3 className="text-center mb-4" style={headerStyle}>All Users</h3>
            <table className="table table-hover table-light table-striped">
              <thead>
                <tr>
                  <th>S.No</th>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Number of Queries</th>
                </tr>
              </thead>
              <tbody>
                {users.map((user, index) => (
                  <tr key={user._id}>
                    <td>{index + 1}</td>
                    <td>{user.firstname} {user.lastname}</td>
                    <td>{user.email}</td>
                    <td>{user.querycount}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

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

export default Viewalluser;
