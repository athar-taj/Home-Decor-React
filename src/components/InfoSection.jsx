import React from "react";
import furniture from "../assets/furniture.jpg";
import home3 from "../assets/home3.png";
import home4 from "../assets/home4.jpg";
import arrow3 from "../assets/Arrow 3.png";
import arrow2 from "../assets/Arrow 2.png";
import shuttle from "../assets/shuttle.png";
import idea from "../assets/idea.png";
import check from "../assets/check-mark.png";
import profile2 from "../assets/profile2.jpg";
import profile3 from "../assets/profile3.jpg";

const InfoSection = () => {
  return (
    <>
      <section className="info-section py-5">
        <div className="container">
          <div className="row align-items-center g-4">
            <div className="col-md-6">
              <img
                src={home3}
                className="img-fluid rounded shadow"
                alt="Home 3"
                style={{ objectFit: "cover", maxHeight: "500px" }}
              />
            </div>
            <div className="col-md-6">
              <h1 className="fw-bold display-5">
                Designing Your Dream With Brilliance
              </h1>
              <p className="mt-4">
                Elevate your spaces with bespoke interior designs that reflect
                your unique style and aspirations, crafted with precision and
                brilliance for an unforgettable living experience.
              </p>

              <div className="accordion accordion-flush mt-4" id="accordionFlushExample">
                <div className="accordion-item shadow-sm mb-3">
                  <h2 className="accordion-header">
                    <button
                      className="accordion-button collapsed"
                      type="button"
                      data-bs-toggle="collapse"
                      data-bs-target="#flush1"
                      aria-expanded="false"
                      aria-controls="flush1"
                    >
                      Living Room Interior Design
                    </button>
                  </h2>
                  <div
                    id="flush1"
                    className="accordion-collapse collapse"
                    data-bs-parent="#accordionFlushExample"
                  >
                    <div className="accordion-body">
                      Placeholder content for the living room interior design
                      section. Customize with real project details.
                    </div>
                  </div>
                </div>

                <div className="accordion-item shadow-sm">
                  <h2 className="accordion-header">
                    <button
                      className="accordion-button collapsed"
                      type="button"
                      data-bs-toggle="collapse"
                      data-bs-target="#flush2"
                      aria-expanded="false"
                      aria-controls="flush2"
                    >
                      Commercial Office Room Interior Design
                    </button>
                  </h2>
                  <div
                    id="flush2"
                    className="accordion-collapse collapse"
                    data-bs-parent="#accordionFlushExample"
                  >
                    <div className="accordion-body">
                      Placeholder content for the office room design. Customize
                      with more information.
                    </div>
                  </div>
                </div>
              </div>

              <button className="home-btn mt-4">Learn More</button>
            </div>
          </div>
        </div>
      </section>

      <section className="info-section py-5">
        <div className="container">
          <div className="row align-items-center g-4">
            <div className="col-md-6 order-2 order-md-1">
              <h1 className="fw-bold display-5 mb-4">
                Designing Your Dream in Three Simple Steps
              </h1>

              <div className="mb-4">
                <h4 className="fw-semibold d-flex align-items-center">
                  <img src={shuttle} alt="Start" className="me-3" height="25" width="25" />
                  Start Project
                </h4>
                <p>
                  Embark on your design adventure by initiating your project.
                  Share your vision and set the stage for a bespoke design
                  experience.
                </p>
              </div>

              <div className="mb-4">
                <h4 className="fw-semibold d-flex align-items-center">
                  <img src={idea} alt="Craft" className="me-3" height="25" width="25" />
                  Craft
                </h4>
                <p>
                  Collaborate closely to achieve design excellence, refining
                  your vision and crafting brilliance into every aspect of your
                  space.
                </p>
              </div>

              <div>
                <h4 className="fw-semibold d-flex align-items-center">
                  <img src={check} alt="Execute" className="me-3" height="25" width="25" />
                  Execute
                </h4>
                <p>
                  Witness your vision becoming a reality as we execute the
                  design plan with precision. Celebrate the joy of your newly
                  transformed space.
                </p>
              </div>
            </div>
            <div className="col-md-6 order-1 order-md-2 text-center">
              <img
                src={furniture}
                className="img-fluid rounded shadow"
                alt="Furniture"
                style={{ objectFit: "cover", maxHeight: "500px" }}
              />
            </div>
          </div>
        </div>
      </section>

      <section className="info-section py-5">
        <div className="container">
          <div className="row align-items-center g-4">

            <div className="col-lg-6 col-md-12 text-center">
              <div className="position-relative">
                <img
                  src={home4}
                  className="img-fluid rounded shadow"
                  alt="Home 4"
                  style={{ objectFit: "cover", maxHeight: "500px", width: "100%" }}
                />
              </div>
              <div className="d-flex justify-content-center gap-3 mt-3">
                <button className="side-btn">
                  <img src={arrow3} alt="prev" />
                </button>
                <button className="side-btn">
                  <img src={arrow2} alt="next" />
                </button>
              </div>
            </div>
            <div className="col-lg-6 col-md-12">
              <h1 className="fw-bold display-5 mb-4 text-center text-lg-start">
                What Our Clients Say
              </h1>

              <div className="mb-5 p-3 rounded shadow-sm bg-light">
                <h1 className="fs-1">“</h1>
                <p className="mb-3">
                  Working with your design team was an absolute pleasure. The
                  attention to detail and creativity exceeded my expectations.
                  Thank you for making my home beautiful!
                </p>
                <h5 className="mt-3 d-flex align-items-center">
                  <img
                    src={profile3}
                    className="rounded-circle me-2"
                    alt="James Bennett"
                    style={{ width: "40px", height: "40px", objectFit: "cover" }}
                  />
                  James Bennett
                </h5>
              </div>

              <div className="p-3 rounded shadow-sm bg-dark text-white">
                <h1 className="fs-1">“</h1>
                <p className="mb-3">
                  The collaboration process was seamless, and the end result was
                  beyond my imagination. Truly grateful for your dedication and
                  expertise!
                </p>
                <h5 className="mt-3 d-flex align-items-center">
                  <img
                    src={profile2}
                    className="rounded-circle me-2"
                    alt="Sophie Carter"
                    style={{ width: "40px", height: "40px", objectFit: "cover" }}
                  />
                  Sophie Carter
                </h5>
              </div>
            </div>
          </div>
        </div>
      </section>

    </>
  );
};

export default InfoSection;
