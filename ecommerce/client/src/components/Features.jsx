import React from "react";

const Features = () => {
  return (
    <section className="py-5">
      <div className="container">
        {/* Section Title */}
        <div className="text-center mb-5">
          <h2 className="fw-bold">Why Choose Us</h2>
          <p className="text-muted">
            We provide the best experience for online shopping
          </p>
        </div>

        <div className="row g-4">
          {/* Feature 1 */}
          <div className="col-md-4">
            <div className="card h-100 text-center shadow-sm border-0">
              <div className="card-body">
                <i
                  className="bi bi-truck text-primary mb-3"
                  style={{ fontSize: "2.5rem" }}
                ></i>
                <h5 className="card-title">Fast Delivery</h5>
                <p className="card-text text-muted">
                  Get your orders delivered quickly and safely to your doorstep.
                </p>
              </div>
            </div>
          </div>

          {/* Feature 2 */}
          <div className="col-md-4">
            <div className="card h-100 text-center shadow-sm border-0">
              <div className="card-body">
                <i
                  className="bi bi-shield-check text-primary mb-3"
                  style={{ fontSize: "2.5rem" }}
                ></i>
                <h5 className="card-title">Secure Payments</h5>
                <p className="card-text text-muted">
                  Your transactions are protected with industry-level security.
                </p>
              </div>
            </div>
          </div>

          {/* Feature 3 */}
          <div className="col-md-4">
            <div className="card h-100 text-center shadow-sm border-0">
              <div className="card-body">
                <i
                  className="bi bi-headset text-primary mb-3"
                  style={{ fontSize: "2.5rem" }}
                ></i>
                <h5 className="card-title">24/7 Support</h5>
                <p className="card-text text-muted">
                  Our support team is available anytime to help you.
                </p>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default Features;
