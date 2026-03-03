import React from "react";

const Verify = () => {
  return (
    <div className="container vh-100 d-flex align-items-center justify-content-center">
      <div className="row w-100 justify-content-center">
        <div className="col-md-6 col-lg-5">
          <div className="card shadow text-center p-4">
            
            <div className="mb-3">
              <i
                className="bi bi-envelope-check-fill text-primary"
                style={{ fontSize: "3rem" }}
              ></i>
            </div>

            <h4 className="mb-2">Check Your Email</h4>

            <p className="text-muted">
              We’ve sent a verification link to your email address.
              Please check your inbox and click the link to verify your account.
            </p>

          </div>
        </div>
      </div>
    </div>
  );
};

export default Verify;
