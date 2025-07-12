import React, { useState, useEffect } from 'react';
import Adminsidenav from '../components/Adminsidenav';
import Adminnav from '../components/Adminnav';
import img from "../images/b-5.jpg";
import { useNavigate } from 'react-router-dom';

const ViewallFeedback = () => {
  const [activeTab, setActiveTab] = useState('feedback');
  const [activeTabname, setActiveTabname] = useState('feedback');
  const [data, setData] = useState([]);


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



  const fetchData = async (endpoint) => {
    try {
      const response = await fetch(`http://localhost:8000/${endpoint}`);
      const result = await response.json();
      console.log(result)
      if(result.message){
        setData("");
      }
      else{
          setData(result);
      }
    } catch (error) {
      console.error(`Error fetching ${endpoint}:`, error);
    }
  };

  useEffect(() => {
    fetchData(activeTab);
  }, [activeTab]);

  const getHeaders = () => {
    switch (activeTab) {
      case 'complaint':
        return ['ID', 'Name', 'Email', 'Product Code', 'Complaint'];
      case 'enquiry':
        return ['ID', 'Name', 'Email', 'Product Code', 'Query'];
      default:
        return ['ID', 'Name', 'Email', 'Feedback'];
    }
  };
  

  const renderRows = () => {
    return (data ?data.map((item) => (
      <tr key={item._id}>
        <td>{item._id}</td>
        <td>{item.name}</td>
        <td>{item.email}</td>
        {activeTab === 'feedback' && <td>{item.feedback}</td>}
        {activeTab === 'complaint' && (
          <>
            <td>{item.productCode}</td>
            <td>{item.complaint}</td>
          </>
        )}
        {activeTab === 'enquiry' && (
          <>
            <td>{item.productCode}</td>
            <td>{item.query}</td>
          </>
        )}
      </tr>
    )) : <tr>
        <td colSpan={5} align='center'>No Data Found</td>
    </tr> );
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
        <div className="container mt-5">
      <h2 className="text-center mb-4">View All {activeTabname}</h2>

      <div className="btn-group d-flex justify-content-center mb-4">
        <button
          className={`btn ${activeTab === 'feedback' ? 'btn-danger' : 'btn-outline-light'}`}
          onClick={() => {setActiveTab('feedback'); setActiveTabname('Feedback')}}
        >
          Feedback
        </button>
        <button
          className={`btn ${activeTab === 'complaint' ? 'btn-danger' : 'btn-outline-light'}`}
          onClick={() =>{ setActiveTab('complaint'); setActiveTabname('Complaint')}}
        >
          Complaint
        </button>
        <button
          className={`btn ${activeTab === 'enquiry' ? 'btn-danger' : 'btn-outline-light'}`}
          onClick={() =>{ setActiveTab('enquiry'); setActiveTabname('Enquiry')}}
        >
          Enquiry
        </button>
      </div>

      <div className="table-responsive">
        <table className="table table-striped table-bordered">
          <thead className="table-dark">
            <tr>
              {getHeaders().map((header) => (
                <th key={header}>{header}</th>
              ))}
            </tr>
          </thead>
          <tbody>{renderRows()}</tbody>
        </table>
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
};

export default ViewallFeedback;
