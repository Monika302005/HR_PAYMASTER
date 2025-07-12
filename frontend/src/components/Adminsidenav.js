import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';

function Adminsidenav(props) {
  

  const [counts, setCounts] = useState({
    pendingCount: 0,
    processingCount: 0,
    completedCount: 0,
  });

 
  const fetchCounts = async () => {
    try {
      const response = await fetch('http://localhost:8000/admin/getquerycounts');
      const data = await response.json();
      setCounts({
        pendingCount: data.pendingCount,
        processingCount: data.processingCount,
        completedCount: data.completedCount,
      });
    } catch (error) {
      // console.error('Error fetching counts:', error);
      alert("Error fetching counts")
    }
  };


  useEffect(() => {
    fetchCounts();
  }, []); 

  return (
    <div className="row">
      <div className="col-sm-12 text-light pt-4" style={{marginLeft:'1rem'}}>
      <Link className='nav-link my-3 ps-4' to={`/`}>
          <i className='fa fa-home'> </i><span style={{fontSize:"20px", fontWeight:"500"}}> Home</span>
        </Link>
        <Link className="nav-link my-3 ps-4" to={'/admindash'}>
          <i className="fa fa-book"></i>
          <span style={{ fontSize: "20px", fontWeight: "600" }}> Dashboard</span>
        </Link>
        <Link className="nav-link my-3 ps-4" to={`/viewalluser`}>
          <i className="fa fa-user"></i>
          <span> View All Users: {props.usercount} </span>
        
        </Link>
        <Link className="nav-link my-3 ps-4" to={`/handelsal`}>
          <i className="fa fa-user"></i>
          <span> Salary Manage </span>
        
        </Link>
        <Link className="nav-link my-3 ps-4" to={`/adattendance`}>
          <i className="fa fa-user"></i>
          <span> Attendance Manage </span>
        
        </Link>
        <Link className="nav-link my-3 ps-4" to={`/handelpenquery`}>
          <i className="fa fa-eye"></i>
          <span> View Pending Query: </span>
          <span>{counts.pendingCount}</span>
        </Link>
        <Link className="nav-link my-3 ps-4" to={`/handelproquery`}>
          <i className="fa fa-eye"></i>
          <span> View Processing Query: </span>
          <span>{counts.processingCount}</span>
        </Link>
        <Link className="nav-link my-3 ps-4" to={`/handelcomquery`}>
          <i className="fa fa-eye"></i>
          <span> View Completed Query: </span>
          <span>{counts.completedCount}</span>
        </Link>
        <Link className="nav-link my-3 ps-4" to={`/viewfeedback`}>
        <i class="fa-solid fa-comments"></i>
          <span> View Feedback: </span>
        </Link>
      </div>
    </div>
  );
}

export default Adminsidenav;
