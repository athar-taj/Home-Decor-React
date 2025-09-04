import React from "react";
import { links } from "../utils/links";
import logo2 from "../assets/Logo 2.png";
import facebookIcon from "../assets/facebook.png";
import linkedinIcon from "../assets/linkedin.png";
import instaIcon from "../assets/insta.png";
import twitterIcon from "../assets/twitter.png";

const Footer = () => {
  return (
    <footer className="bg-dark text-light pt-5 ">
      <div className="container">
        <div className="row gy-4">
          <div className="col-12 col-md-6 col-lg-3">
            <h1>
              <img src={logo2} alt="Logo" className="img-fluid" />
            </h1>
            <p className="fw-medium mt-3">
              VivaDecor your premier destination for luxury and modern interior design
            </p>
            <div className="d-flex mt-3">
              <a href={links.facebook} target="_blank" rel="noopener noreferrer">
                <img src={facebookIcon} alt="Facebook" className="me-3" width="30" height="30" />
              </a>
              <a href={links.linkedin} target="_blank" rel="noopener noreferrer">
                <img src={linkedinIcon} alt="LinkedIn" className="me-3" width="30" height="30" />
              </a>
              <a href={links.instagram} target="_blank" rel="noopener noreferrer">
                <img src={instaIcon} alt="Instagram" className="me-3" width="30" height="30" />
              </a>
              <a href={links.twitter} target="_blank" rel="noopener noreferrer">
                <img src={twitterIcon} alt="Twitter" width="30" height="30" />
              </a>
            </div>
          </div>

          <div className="col-6 col-md-3 col-lg-3">
            <ul className="list-unstyled">
              <li className="fw-bold mb-2">Our Service</li>
              <li>Interior Design</li>
              <li>Outdoor Design</li>
              <li>Lighting Design</li>
              <li>Office Design</li>
            </ul>
          </div>

          <div className="col-6 col-md-3 col-lg-3">
            <ul className="list-unstyled">
              <li className="fw-bold mb-2">Quick Links</li>
              <li>
                <a href={links.reviews} className="text-decoration-none text-light">Reviews</a>
              </li>
              <li>
                <a href={links.careers} className="text-decoration-none text-light">Careers</a>
              </li>
              <li>
                <a href={links.pricing} className="text-decoration-none text-light">Pricing</a>
              </li>
              <li>
                <a href={links.pressInquiry} className="text-decoration-none text-light">Press Inquiry</a>
              </li>
            </ul>
          </div>

          <div className="col-12 col-md-6 col-lg-3">
            <ul className="list-unstyled">
              <li className="fw-bold mb-2">Contact Us</li>
              <li>
                Email:{" "}
                <a
                  href={`mailto:${links.email}`}
                  className="text-decoration-none text-light"
                >
                  {links.email}
                </a>
              </li>
              <li>Address: {links.address}</li>
            </ul>
          </div>
        </div>

        <div className="text-center mt-4 border-top pt-3">
          <p className="mb-0">© {new Date().getFullYear()} VivaDecor. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
