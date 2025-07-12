import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

function Sidenav() {
  const [uid, setUid] = useState("");
  const navigate = useNavigate();

  const [counts, setCounts] = useState({
    pendingCount: 0,
    processingCount: 0,
    completedCount: 0,
  });

  const fetchCounts = async (userId) => {
    try {
      const response = await fetch(`http://localhost:8000/getuserquerycounts/${userId}`);
      const data = await response.json();
      setCounts({
        pendingCount: data.pendingCount,
        processingCount: data.processingCount,
        completedCount: data.completedCount,
      });
    } catch (error) {
      console.error('Error fetching user query counts:', error);
    }
  };

  const validate = () => {
    const user = localStorage.getItem('user');
    if (!user) {
      navigate('/Login');
    } else {
      setUid(user);
      fetchCounts(user);
    }
  };

  useEffect(() => {
    validate();
  }, []);

  return (
    <div className='row'>
      <div className='col-sm-12 text-light pt-4' style={{ marginLeft: '1rem' }}>
        <Link className='nav-link my-3 ps-4' to={`/`}>
          <i className='fa fa-home'></i>
          <span style={{ fontSize: "18px", fontWeight: "500" }}> Home</span>
        </Link>
        <Link className='nav-link my-3 ps-4' to={`/userdash`}>
          <i className='fa fa-book'></i>
          <span style={{ fontSize: "18px", fontWeight: "500" }}> Dashboard</span>
        </Link>
        <Link className='nav-link my-3 ps-4' to={`/addquery`}>
          <i className='fa fa-question'></i>
          <span> Add Query</span>
        </Link>
        <Link className='nav-link my-3 ps-4' to={`/viewpenquery`}>
          <i className='fa fa-eye'></i>
          <span> View Pending Query: </span>
          <span>{counts.pendingCount}</span>
        </Link>
        <Link className='nav-link my-3 ps-4' to={`/viewproquery`}>
          <i className='fa fa-eye'></i>
          <span> View Processing Query: </span>
          <span>{counts.processingCount}</span>
        </Link>
        <Link className='nav-link my-3 ps-4' to={`/viewcomquery`}>
          <i className='fa fa-eye'></i>
          <span> View Completed Query: </span>
          <span>{counts.completedCount}</span>
        </Link>
        <Link className='nav-link my-3 ps-4' to={`/viewsal`}>
        <i class="fa-solid fa-money-bills"></i>
          <span> View Salary </span>
        </Link>
        <Link className='nav-link my-3 ps-4' to={`/uattendance`}>
        <i class="fa-solid fa-money-bills"></i>
          <span> View Attendance </span>
        </Link>
      </div>
    </div>
  );
}

export default Sidenav;
