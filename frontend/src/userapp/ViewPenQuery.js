import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Sidenav from "../components/Sidenav";
import img from "../images/b-5.jpg"; 
import Topnav from "../components/Topnav";

function ViewPenQuery() {
  const [uid,setUid]=useState("");
    const navigate = useNavigate();
  const [penquery, setPenquery] = useState([]);

  const getpenquery = async () => {
    const response = await fetch(`http://localhost:8000/getpenquery/${uid}`);
    const data = await response.json();
    if (data.msg === "Success") {
      setPenquery(data.result);
    }
  };

  const truncateText = (text, maxLength) => {
    if (text.length > maxLength) {
      return `${text.substring(0, maxLength)}...`;
    }
    return text;
  };

  const validate = ()=>{
    if(!localStorage.getItem('user')){
        navigate('/Login')
    }
    else{
    setUid(localStorage.getItem('user'))
    }
}
  useEffect(() => {
    validate();
    getpenquery();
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
    textAlign: "center"
  };

  return (
    <div className="w-100" style={{ height: '100vh', overflowX: "hidden" }}>
     
      <div className="row" style={{ height: "7%", backgroundColor: "#343a40", position: 'relative' }}>
        <div className="col-12 text-center text-light py-2" style={{marginLeft:'2rem'}}>
        <div className="d-lg-block d-none mt-3 "><Topnav/></div>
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
      
        <div className="col-12 col-md-2 p-0 d-md-block d-none" style={{ backgroundColor: "#757575", height: "100%", overflow: "hidden" }}>
          <Sidenav />
        </div>
        <div className="col-12 col-md-2 p-0 d-md-none">
          <div className="collapse" id="sidenavCollapse" style={{ backgroundColor: "#626262" }}>
            <Sidenav />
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
         
          <div className="col-md-8 col-lg-6 p-4" style={tableStyle}>
            <h3 className="text-center mb-4" style={headerStyle}>Pending Queries</h3>
            <div className="table-responsive">
              <table className="table table-hover table-light table-striped">
                <thead className="thead-dark">
                  <tr>
                    <th>S.No</th>
                    <th>Department</th>
                    <th>Subject</th>
                    <th>Query</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {penquery.length > 0 ? (
                    penquery.map((e, index) => (
                      <tr key={index}>
                        <td>{index + 1}</td>
                        <td>{e.department}</td>
                        <td>{e.subject}</td>
                        <td>{truncateText(e.description, 50)}</td>
                       
                        <td>
                          <Link to={`/editquery/${e._id}`} className="btn btn-sm btn-primary">
                            Edit
                          </Link>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan="5" className="text-center">No queries found</td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>

     
      <style >{`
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

export default ViewPenQuery;
