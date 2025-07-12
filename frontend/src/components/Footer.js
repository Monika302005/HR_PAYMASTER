import React from "react";
import year from "../images/footer.png";
import logo from "../images/logo1.png";
import { FaFacebookF, FaLinkedinIn } from "react-icons/fa";
import { RiTwitterXLine, RiYoutubeLine } from "react-icons/ri";
import { GrInstagram } from "react-icons/gr";
import { Container, Row, Col, Image, Nav } from "react-bootstrap";

const Footer = () => {
  return (
    <footer className="bg-dark text-white py-4">
      <Container>
        <Row className="mb-4">
          <Col md={3} sm={6} className="mb-3 mb-md-0">
            <Image src={logo} alt="HR PAYMASTER Logo" fluid className="mb-3" style={{height:"50px"}}/>
            <div>
              <p className="mb-2">
                H-50, Sector 8, Lucknow, Uttar Pradesh - 226016
              </p>
              <p className="mb-2">Hrpaymaster@hrpaymaster.in</p>
              <p className="mb-2">1800-103-7085</p>
              <p className="mb-2">+91 120 4734400</p>
            </div>
          </Col>
          <Col md={3} sm={6} className="mb-3 mb-md-0">
            <Nav className="flex-column">
              <Nav.Link href="#" className="text-white">
                FAQs
              </Nav.Link>
              <Nav.Link href="#" className="text-white">
                Blogs
              </Nav.Link>
              <Nav.Link href="#" className="text-white">
                Newsletter
              </Nav.Link>
              <Nav.Link href="#" className="text-white">
                News & Events
              </Nav.Link>
            </Nav>
          </Col>
          <Col md={3} sm={6} className="mb-3 mb-md-0">
            <Nav className="flex-column">
              <Nav.Link href="#" className="text-white">
                Corporate Affairs
              </Nav.Link>
              <Nav.Link href="#" className="text-white">
                Product Warranty & Disclaimer
              </Nav.Link>
              <Nav.Link href="#" className="text-white">
                EU Declaration Form
              </Nav.Link>
              <Nav.Link href="#" className="text-white">
                Loyalty Rewards Program
              </Nav.Link>
              <Nav.Link href="#" className="text-white">
                IMS Policy
              </Nav.Link>
              <Nav.Link href="#" className="text-white">
                Quality Policy
              </Nav.Link>
            </Nav>
          </Col>
          <Col
            md={3}
            sm={6}
            className="d-flex align-items-center justify-content-center"
          >
            <Image
              src={year}
              alt="25 Years Excellence Logo"
              fluid
              className="w-50"
            />
          </Col>
        </Row>

        <Row className="border-top border-dark pt-3">
          <Col className="text-center text-md-start mb-3 mb-md-0">
            <p className="mb-2">
              © 2024, All rights reserved 
            </p>
          </Col>

          <Col md={3} className="text-center text-md-end">
            <div className="d-flex justify-content-center justify-content-md-end gap-3">
              <a
                href="https://www.facebook.com/Hrpaymastersafetyproducts/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white"
              >
                <FaFacebookF className="fs-4" style={{ color: "red" }} />
              </a>
              <a
                href="https://www.instagram.com/HrPayMaster_safety/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white"
              >
                <GrInstagram className="fs-4" style={{ color: "red" }} />
              </a>
              <a
                href="https://www.linkedin.com/company/HrPayMaster/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white"
              >
                <FaLinkedinIn className="fs-4" style={{ color: "red" }} />
              </a>
              <a
                href="https://www.youtube.com/channel/UCaqIglxwt9USY0j-7bZomjQ"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white"
              >
                <RiYoutubeLine className="fs-4" style={{ color: "red" }} />
              </a>
              <a
                href="https://x.com/HrPayMaster_india"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white"
              >
                <RiTwitterXLine className="fs-4" style={{ color: "red" }} />
              </a>
            </div>
          </Col>
        </Row>
      </Container>
    </footer>
  );
};

export default Footer;
