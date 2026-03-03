import React from "react";

const Hero = () => {
  return (
    <section className="bg-light py-3">
      <div className="container">
        <div className="row align-items-center">

          {/* Text Content */}
          <div className="col-md-6 mb-4 mb-md-0">
            <h1 className="fw-bold mb-3">
              Discover the Best Products
            </h1>
            <p className="text-muted mb-4">
              Shop the latest trends with unbeatable prices and fast delivery.
              Everything you need, all in one place.
            </p>
            <button className="btn btn-primary btn-lg">
              Shop Now
            </button>
          </div>

          {/* Image */}
          <div className="col-md-6 text-center">
            <img
              src="https://images.unsplash.com/photo-1523275335684-37898b6baf30"
              alt="Hero"
              className="img-fluid rounded shadow"
            />
          </div>

        </div>
      </div>
    </section>
  );
};

export default Hero;
