import React from "react";

const Newsletter = () => {
  return (
    <section className="newsletter container my-5">
      <div className="bg-white shadow rounded p-5 text-center">
        <h4 className="fw-semibold">
          Subscribe to Our Newsletter for Design Insights
        </h4>
        <p className="fw-medium pt-3 mx-auto" style={{ maxWidth: "600px" }}>
          Be the first to discover trends, inspirations, and special offers as we
          bring the world of design directly to your inbox
        </p>

        <div className="row justify-content-center mt-4">
          <div className="col-12 col-md-8 col-lg-6">
            <form className="d-flex flex-column flex-sm-row">
              <input
                type="email"
                className="form-control mb-2 mb-sm-0 me-sm-2"
                placeholder="Enter Your Email Address"
                required
              />
              <button className="btn btn-dark px-4" type="submit">
                Send
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Newsletter;
