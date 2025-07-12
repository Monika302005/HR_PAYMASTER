import React, { useState } from "react";
import c1 from "../images/c1.jpg";
import c2 from "../images/c2.jpg";
import c3 from "../images/c3.jpg";
import c4 from "../images/c4.jpg";
import c5 from "../images/c5.jpg";
import c6 from "../images/c6.jpg";
import c7 from "../images/c7.jpg";
import c8 from "../images/c8.jpg";
import news from "../images/HRnews.jpg";

const Testimonials = () => {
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

  const companies1 = [c1, c2, c3, c4];
  const companies2 = [c5, c6, c7, c8];

  const nextTestimonial = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentIndex(
      (prevIndex) => (prevIndex - 1 + testimonials.length) % testimonials.length
    );
  };

  return (
    <div className="container py-5">
      <h2 className="text-center mb-4">Testimonials</h2>
      <div className="row align-items-center">
        <div className="col-lg-3 d-none d-lg-block">
          <div className="d-flex flex-column align-items-center">
            {companies1.map((company, index) => (
              <img
                key={index}
                src={company}
                alt={`Company ${index + 1}`}
                className="img-fluid rounded-circle mb-3"
                style={{ width: "80px", height: "80px" }}
              />
            ))}
          </div>
        </div>
        <div className="col-lg-6 col-12 d-flex flex-column align-items-center">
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
              <p className="font-weight-bold mt-2">{testimonials[currentIndex].author}</p>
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
        <div className="col-lg-3 d-none d-lg-block">
          <div className="d-flex flex-column align-items-center">
            {companies2.map((company, index) => (
              <img
                key={index}
                src={company}
                alt={`Company ${index + 1}`}
                className="img-fluid rounded-circle mb-3"
                style={{ width: "80px", height: "80px" }}
              />
            ))}
          </div>
        </div>
      </div>
      <div className="text-center mt-4">
        <img src={news} className="img-fluid" style={{ maxWidth: "80%" }} alt="News" />
      </div>
    </div>
  );
};

export default Testimonials;
