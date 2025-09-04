import React from "react";
import { Element } from "react-scroll";
import homeImage1 from "../assets/home1.jpg";
import homeImage2 from "../assets/home2.jpg";

import Navbar from "./Navbar";
import ServiceSection from "./ServiceSection";
import InfoSection from "./InfoSection";
import Newsletter from "./Newsletter";
import Footer from "./Footer";
import ErrorBoundary from "../error/ErrorBoundary";

const HomeSection = () => {
  return (
    <>
      <ErrorBoundary>
        <Navbar />
      </ErrorBoundary>

      <ErrorBoundary>
        <section className="home-section">
          <div className="container">
            <div className="row align-items-center mb-5">
              <div className="col-md-6 mb-4 mb-md-0">
                <h1 className="main-heading">Interior Design</h1>
                <p className="card-text pt-4">
                  Step into a world where the art of Interior Design is
                  meticulously crafted to bring together timeless elegance and
                  cutting-edge modern Innovation, allowing you to transform your
                  living spaces into the epitome of luxury and sophistication.
                </p>
              </div>
              <div className="col-md-6 text-center">
                <img
                  src={homeImage1}
                  alt="home1"
                  className="img-fluid rounded shadow"
                  style={{ maxHeight: "300px", objectFit: "cover" }}
                />
              </div>
            </div>

            <div className="row align-items-center">
              <div className="col-md-6 mb-4 mb-md-0">
                <button className="home-btn mb-4">Start Project</button>
                <ul className="no-def d-flex flex-wrap p-0">
                  <li className="me-4">
                    <h4>300+</h4>
                    <label>Project Complete</label>
                  </li>
                  <li className="me-4">
                    <h4>600+</h4>
                    <label>Satisfied Client</label>
                  </li>
                  <li>
                    <h4>100+</h4>
                    <label>Unique Design</label>
                  </li>
                </ul>
              </div>
              <div className="col-md-6 text-center">
                <img
                  src={homeImage2}
                  alt="home2"
                  className="img-fluid rounded shadow"
                  style={{ maxHeight: "300px", objectFit: "cover" }}
                />
              </div>
            </div>
          </div>
        </section>
      </ErrorBoundary>

      <ErrorBoundary>
        <Element name="services">
          <ServiceSection />
        </Element>
      </ErrorBoundary>

      <ErrorBoundary>
        <InfoSection />
      </ErrorBoundary>

      <ErrorBoundary>
        <Newsletter />
      </ErrorBoundary>

      <ErrorBoundary>
        <Footer />
      </ErrorBoundary>
    </>
  );
};

export default HomeSection;
