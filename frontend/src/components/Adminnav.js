import React from 'react';
import {useNavigate } from 'react-router-dom';

function Adminnav() {
  const navigate = useNavigate();
  return (
    <div className='d-flex align-items-center   h-100 p-auto'>
      <div style={{marginRight:"5.4rem"}}>
        <h5>Admin Zone</h5>
      </div>
      <div >
        <h5>
          
          <button className='btn btn-outline-danger mx-1 ' onClick={()=>{
        localStorage.removeItem('useradmin');
        navigate('/Adminlogin')
    }} ><i className="fa-solid fa-right-from-bracket"></i></button>
            
          
        </h5>
      </div>
    </div>
  );
}

export default Adminnav;
