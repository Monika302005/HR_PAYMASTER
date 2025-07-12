import React from 'react';
import { Link } from 'react-router-dom';

function Topnav() {
  return (
    <div className='d-flex align-items-center   h-100 p-auto'>
      <div style={{marginRight:"6.2rem"}}>
        <h5>User Zone</h5>
      </div>
      <div >
        <h5>
          <Link to='/login' onClick={()=>{
            localStorage.removeItem('user')
          }} className='nav-link '>
            <i className="fa-solid fa-right-from-bracket"></i>
          </Link>
        </h5>
      </div>
    </div>
  );
}

export default Topnav;
