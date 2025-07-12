import React, { useState } from "react";
import video from "../images/HRpaymaster.mp4";
import Navbar from "./Navbar";
import Footer from "./Footer";
import sl1 from "../images/sl1.jpg";
import sl2 from "../images/sl2.jpg";
import sl3 from "../images/sl3.jpg";
import sl4 from "../images/sl4.jpg";
import sl5 from "../images/sl5.jpg";
import sl6 from "../images/sl6.jpg";
import sl7 from "../images/sl7.jpg";
import sl8 from "../images/sl8.jpg";
import sl9 from "../images/sl9.jpg";

function Career() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const testimonials = [
    {
      text: "Hr PayMaster's safety solutions have been pivotal in ensuring our team's safety.",
      author: "John Doe, Safety Manager",
    },
    {
      text: "Their training programs are top-notch and very informative.",
      author: "Jane Smith, HR Director",
    },
    {
      text: "We trust Hr PayMaster for all our safety needs.",
      author: "Robert Brown, Operations Head",
    },
  ];

  const nextTestimonial = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentIndex(
      (prevIndex) => (prevIndex - 1 + testimonials.length) % testimonials.length
    );
  };

  return (
    <>
      <Navbar />
      <div className="row mx-auto mt-5 mb-5" style={{paddingTop:'10%'}}>
        <div className="col-md-5 ms-auto">
          <h1>Why Join Us</h1>
          <p>
          Hr PayMaster was founded with the ideal of saving lives. We are committed
            towards safety at work and we invite like-minded individuals to join
            us in our journey towards positively impacting the world through our
            efforts.
          </p>
          <p>
            Join our team of 4000+ dedicated professionals on a mission to
            enhance occupational safety.
          </p>
        </div>
        <div className="col-md-5 me-auto">
          <video className="w-100" controls>
            <source src={video} type="video/mp4" />
            Your browser does not support the video tag.
          </video>
        </div>
      </div>

      <div className="py-5" style={{ backgroundColor: "#EEEEEE" }}>
        <h1 className="text-center mb-4">What our Employees Say</h1>
        <h5 className="text-center mb-4">
          Get insights from our employees and their experiences and love for
          their organization
        </h5>
        <div className="row align-items-center">
          <div className="col-lg-12 col-12 d-flex flex-column align-items-center">
            <div
              className="testimonial-slider p-4 bg-white shadow-sm rounded d-flex flex-column align-items-center"
              style={{ position: "relative" }}
            >
              <button
                onClick={prevTestimonial}
                className="btn btn-outline-primary position-absolute top-50 start-0 translate-middle-y"
                style={{ left: "-2rem" }}
              >
                {"<"}
              </button>
              <div className="text-center" style={{ maxWidth: "500px" }}>
                <p className="font-italic">{testimonials[currentIndex].text}</p>
                <p className="font-weight-bold mt-2">
                  {testimonials[currentIndex].author}
                </p>
              </div>
              <button
                onClick={nextTestimonial}
                className="btn btn-outline-primary position-absolute top-50 end-0 translate-middle-y"
                style={{ right: "-2rem" }}
              >
                {">"}
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="text-center py-5">
        <h1>Culture at KARAM</h1>
        <h5>
        Hr PayMaster provides a fulfilling work environment where employees can make
          a difference
        </h5>
        <div>
          <div
            id="carouselExampleAutoplaying"
            className="carousel slide"
            data-bs-ride="carousel"
          >
            <div className="carousel-inner">
              <div className="carousel-item active">
                <div className="d-flex justify-content-center">
                  <img src={sl1} className="d-block w-25" alt="..." />
                  <img src={sl2} className="d-block w-25" alt="..." />
                  <img src={sl3} className="d-block w-25" alt="..." />
                </div>
              </div>
              <div className="carousel-item">
                <div className="d-flex justify-content-center">
                  <img src={sl4} className="d-block w-25" alt="..." />
                  <img src={sl5} className="d-block w-25" alt="..." />
                  <img src={sl6} className="d-block w-25" alt="..." />
                </div>
              </div>
              <div className="carousel-item">
                <div className="d-flex justify-content-center">
                  <img src={sl7} className="d-block w-25" alt="..." />
                  <img src={sl8} className="d-block w-25" alt="..." />
                  <img src={sl9} className="d-block w-25" alt="..." />
                </div>
              </div>
            </div>
            <button
              className="carousel-control-prev"
              type="button"
              data-bs-target="#carouselExampleAutoplaying"
              data-bs-slide="prev"
              style={{ color: "black" }}
            >
              <span className="carousel-control-prev-icon" aria-hidden="true"     style={{ filter: "invert(100%)" }}></span>
              <span className="visually-hidden">Previous</span>
            </button>
            <button
              className="carousel-control-next"
              type="button"
              data-bs-target="#carouselExampleAutoplaying"
              data-bs-slide="next"
              style={{ color: "black" }}
            >
              <span className="carousel-control-next-icon" aria-hidden="true"     style={{ filter: "invert(100%)" }}></span>
              <span className="visually-hidden">Next</span>
            </button>
          </div>
        </div>
      </div>

      <Footer />
    </>
  );
}

export default Career;
