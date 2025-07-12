import React from "react";

import s1 from "../images/slide1.jpg";
import s2 from "../images/slide2.jpg";
import s3 from "../images/slide3.jpg";
import s4 from "../images/slide4.jpg";
import { FaNewspaper } from "react-icons/fa6";
import { FaShoppingCart } from "react-icons/fa";
import About from "./About";
import Services from "./Services";
import Precence from "./Precence";
import Env from "./Env";
import Footer from "./Footer";

import Navbar from "./Navbar";
import Intro from "./Intro";
const Home = () => {
  return (
    <>
    
     <Navbar/>
     <Intro/>
      <About />
      <Services />
      <Precence />
      <Env />
      
      <Footer />
    </>
  );
};


export default Home;
