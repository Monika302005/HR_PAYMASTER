import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faUser, faEnvelope, faLock } from '@fortawesome/free-solid-svg-icons';
import backgroundImage from '../images/sign.jpg'; 
import Navbar from "./Navbar";
import Footer from "./Footer";

function Registration() {
  const navigate = useNavigate();
  const [firstname, setFirstname] = useState("");
  const [lastname, setLastname] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const regcode = async (e) => {
    e.preventDefault();
    const user = { firstname, lastname, email, password };
    try {
      const response = await fetch('http://localhost:8000/', {
        method: 'POST',
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(user)
      });
      const result = await response.json();
    
      if (result.msg === "Success") {
        alert("Registration Success 😉");
        setFirstname("");
        setLastname("");
        setEmail("");
        setPassword("");
        
        navigate(`/login`);
      } else {
        alert("Registration Failed 🥲 ");
      }
    } catch (error) {
      console.error('Error during fetch:', error);
    }
  };

  const pageStyle = {
    backgroundImage: `url(${backgroundImage})`,
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    height: '100vh',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
  };

  const formStyle = {
    background: 'rgba(33, 37, 41, 0.85)',
    borderRadius: '10px',
    boxShadow: '0 4px 15px rgba(255, 255, 255, 0.2)',
    color: 'white',
    padding: '17px',
    width: '90%',
    height:'63%',
    maxWidth: '420px',
    maxHeight:'415px'
  };

  const inputWrapperStyle = {
    position: 'relative',
    marginBottom: '15px'
  };

  const inputStyle = {
    backgroundColor: '#495057',
    color: 'white',
    padding: '10px 40px 10px 40px',
    borderRadius: '5px',
    border: 'none',
    margin:'2%',
    width: '95%',
    boxSizing: 'border-box'
  };

  const iconStyle = {
    position: 'absolute',
    left: '15px',
    top: '50%',
    transform: 'translateY(-50%)',
    color: '#000'
  };

  return (
    <>
    <Navbar/>
    <div style={pageStyle}>
      <form onSubmit={regcode} style={formStyle}>
        <h2 className='text-center mb-4'>
          <u className='text-primary'>Registration</u> Form
        </h2>
        <div style={inputWrapperStyle}>
          <FontAwesomeIcon icon={faUser} style={iconStyle} />
          <input
            className='form-control'
            id='firstname'
            value={firstname}
            onChange={(e) => setFirstname(e.target.value)}
            type='text'
            name='firstname'
            placeholder='First Name'
            style={inputStyle}
          />
        </div>
        <div style={inputWrapperStyle}>
          <FontAwesomeIcon icon={faUser} style={iconStyle} />
          <input
            className='form-control'
            id='lastname'
            value={lastname}
            onChange={(e) => setLastname(e.target.value)}
            type='text'
            name='lastname'
            placeholder='Last Name'
            style={inputStyle}
          />
        </div>
        <div style={inputWrapperStyle}>
          <FontAwesomeIcon icon={faEnvelope} style={iconStyle} />
          <input
            className='form-control'
            id='email'
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            type='email'
            name='email'
            placeholder='e.g. user@example.com'
            style={inputStyle}
          />
        </div>
        <div style={inputWrapperStyle}>
          <FontAwesomeIcon icon={faLock} style={iconStyle} />
          <input
            className='form-control'
            id='password'
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            type='password'
            name='password'
            placeholder='******'
            style={inputStyle}
          />
        </div>
        <button className='btn btn-primary mb-2' type='submit' style={{margin:'1%',width:'95%'}}>
          Submit
        </button>
        <h5 className='text-center'>
          Already have an account? <Link to={'/login'}>Login Here</Link>
        </h5>
      </form>
    </div>
    <Footer />
    </>
  );
}

export default Registration;
