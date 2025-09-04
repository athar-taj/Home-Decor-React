import React from "react";
import line from "../assets/Line 1.png";
import lemp from "../assets/lemp.png";
import sofa from "../assets/sofa.png";
import plant from "../assets/plant.png";

const ServiceSection = () => {
  return (
    <section className="service-section container my-5">
      <h1 className="fw-semibold mb-5">
        <img src={line} alt="" className="me-2" />
        Our Service
      </h1>

      <div className="row g-4">
        <div className="col-md-4">
          <div className="card border-0 h-100">
            <div className="card-body">
              <h4 className="fw-semibold d-flex align-items-center">
                <img
                  src={lemp}
                  alt="Lighting"
                  className="me-2"
                  style={{ height: "50px", width: "50px" }}
                />
                Lighting Design
              </h4>
              <p className="fw-medium mt-3 ms-5">
                Achieve the perfect balance of ambient, task, and accent lighting
                for a functional atmosphere
              </p>
            </div>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card border-0 h-100">
            <div className="card-body">
              <h4 className="fw-semibold d-flex align-items-center">
                <img
                  src={sofa}
                  alt="Outdoor"
                  className="me-2"
                  style={{ height: "50px", width: "50px" }}
                />
                Outdoor Design
              </h4>
              <p className="fw-medium mt-3 ms-5">
                Celebrate the changing seasons with our seasonal outdoor decor
                services
              </p>
            </div>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card border-0 h-100">
            <div className="card-body">
              <h4 className="fw-semibold d-flex align-items-center">
                <img
                  src={plant}
                  alt="Interior"
                  className="me-2"
                  style={{ height: "50px", width: "50px" }}
                />
                Interior Design
              </h4>
              <p className="fw-medium mt-3 ms-5">
                From concept to completion, we oversee every detail to bring your
                vision to life efficiently
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServiceSection;
