import React from 'react'
import Footer from './Footer'
import Navbar from './Navbar'
import { Link } from 'react-router-dom'

function Error() {
  return (
    <>
     <Navbar />
   
    <div className="about-section container">
          <div className="row align-items-center mt-5" style={{height:"50vh"}}>
            
            <div className="col-sm-12 text-center" >
              <h1 className="fw-semibold display-1 fw-bold my-5">404 Error Not Found</h1>
            
              <Link to={'/'} className="btn btn-outline-dark fw-bold" style={{color: "#f04e23"}}>
               Home Page
              </Link>
            </div>
          </div>
        </div>
        <Footer/>
        </>
  )
}

export default Error