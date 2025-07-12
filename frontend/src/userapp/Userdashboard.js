import React, { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import backgroundImage from '../images/bg-1.avif'; 
import Sidenav from "../components/Sidenav";
import Topnav from "../components/Topnav";

function Userdashboard() {
  const [uid,setUid]=useState("");
  const navigate = useNavigate();
  const [firstname, setFirstname] = useState("");
  const [lastname, setLastname] = useState("");
  const [email, setEmail] = useState("");

  const getUser = async () => {
    try {
      const response = await fetch(`http://localhost:8000/${localStorage.getItem('user')}`);
      console.log(`http://localhost:8000/${uid}`)
      if (!response.ok) {
        // alert("server error")
        // console.error('Server error:', response.statusText);
        return;
      }
      
      var data = await response.json(); 
      // console.log('Response Text:', text);
      
        try {
          console.log('Parsed Data:', data);
          setFirstname(data.firstname);
          setLastname(data.lastname);
          setEmail(data.email);
        } catch (error) {
          alert('Error parsing JSON');
        }
     
    } catch (error) {
      alert('Error fetching user');
    }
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
  }, [uid]);
  useEffect(()=>{
    getUser();
  },[])

  const formStyle = {
    background: "rgba(33, 37, 41, 0.85)", 
    borderRadius: "10px", 
    boxShadow: "0 4px 15px rgba(255, 255, 255, 0.2)", 
    color: "white", 
    padding: "2%", 
    maxWidth: "95%",
    maxHeight: "80%", 
    overflowY: "auto", 
    boxSizing: "border-box", 
  };

  const rowFlexStyle = {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '10px',
  };

  const labelStyle = {
    flex: '1',
    fontWeight: 'bold',
    textAlign: 'center',
    marginRight: '10px',
  };

  const valueStyle = {
    flex: '2',
    textAlign: 'left',
    wordBreak: 'break-word',
  };

  return (
    <div className="w-100" style={{ height: '100vh' ,overflowX: "hidden",}}>

      <div className="row" style={{ height: "7%", backgroundColor: "#343a40", position: 'relative' }}>
        <div className="col-12 text-light py-2" style={{marginLeft:'2rem'}}>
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
          <div className="collapse" id="sidenavCollapse" style={{ backgroundColor: "#626262"}}>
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
          <div className="col-md-8 col-11 col-lg-5 p-4 " style={formStyle}>
            <h3 className="text-center mb-4">User Details</h3>
            <div style={rowFlexStyle}>
              <div style={labelStyle}>First Name:</div>
              <div style={valueStyle}>{firstname}</div>
            </div>
            <div style={rowFlexStyle}>
              <div style={labelStyle}>Last Name:</div>
              <div style={valueStyle}>{lastname}</div>
            </div>
            <div style={rowFlexStyle}>
              <div style={labelStyle}>User Email:</div>
              <div style={valueStyle}>{email}</div>
            </div>
            <div className="row mt-3">
              <div className="col-12 text-center">
                <Link to={`/editprofile`} className="btn btn-secondary" style={{ width: '80%' }}>
                  Edit Profile
                </Link>
              </div>
            </div>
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

export default Userdashboard;
