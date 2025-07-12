import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faEnvelope, faLock } from '@fortawesome/free-solid-svg-icons';
import backgroundImage from '../images/loginimg1.jpg';
import Navbar from "./Navbar";
import Footer from "./Footer";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const login = async (e) => {
    e.preventDefault();
    const user = { email, password };
    try {
      const response = await fetch('http://localhost:8000/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(user)
      });
      if (!response.ok) {
        throw new Error(`HTTP error! Status: ${response.status}`);
      }
      const data = await response.json();
      if (data.msg === "Login Success") {
        alert("Login Success 😉");
        setEmail("");
        setPassword("");
        // console.log(data.id);
        localStorage.setItem('user',data.id);
        navigate(`/userdash`);
      } else if(data.msg === "Not Approved by Admin"){
        alert("Not Approved by Admin 😒");
      } 
      else{
        alert("Invalid Email or Password 🤔");
      }
    } catch (error) {
      alert("Error during fetch")
      // console.error('Error during fetch:', error);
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
    padding: '25px',
    width: '90%',
    height:'60%',
    maxWidth: '420px',
    maxHeight:'370px'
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
    width: '100%',
    boxSizing: 'border-box'
  };

  const iconStyle = {
    position: 'absolute',
    left: '10px',
    top: '50%',
    transform: 'translateY(-50%)',
    color: '#000'
  };

  return (
    <>
    <Navbar />
    <div style={pageStyle}>
      <form onSubmit={login} style={formStyle}>
        <h2 className='text-center mb-4'>
          <u className='text-primary'>Login</u> Form
        </h2>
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
        <button className='btn btn-primary w-100 mb-3' type='submit'>
          Submit
        </button>
        <h5 className='text-center'>
          Don't have an account? <Link to={'/registration'}>Register Here</Link>
        </h5>
        <h5 className='text-center'>
          Login as Admin? <Link to={'/adminlogin'}>Admin Login</Link>
        </h5>
      </form>
    </div>
    <Footer />
    </>
  );
}

export default Login;
