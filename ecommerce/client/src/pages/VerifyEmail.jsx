import axios from "axios";
import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

const VerifyEmail = () => {
  const { token } = useParams();
  const [status, setStatus] = useState("Verifying your email...");
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  const verifyEmail = async () => {
    try {
      const res = await axios.post(
        "http://localhost:8000/api/v1/user/verify",
        {},
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      if (res.data.success) {
        setStatus("Email verified successfully");

        setTimeout(()=>{
            navigate('/login')
        },2000)
        
      }
    } catch (err) {
      console.error(err.response || err);
      setStatus(
        err.response?.data?.message ||
          "Verification failed. Link may be invalid or expired."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (token) {
      verifyEmail();
      
    } else {
      setStatus("Invalid verification link");
      setLoading(false);
    }
  }, [token]);

  return (
    <div className="container vh-100 d-flex align-items-center justify-content-center">
      <div className="card p-4 shadow text-center">
        {loading ? (
          <div className="spinner-border text-primary"></div>
        ) : (
          <h5>{status}</h5>
        )}
      </div>
    </div>
  );
};

export default VerifyEmail;