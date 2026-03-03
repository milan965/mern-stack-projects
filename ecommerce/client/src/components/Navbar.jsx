import axios from "axios";
import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { setUser } from "../../redux/userSlice";

const Navbar = () => {
  const navigate = useNavigate();

  const user = useSelector(state => state.user.user);

  const dispatch = useDispatch();

  const admin = user?.role === "admin" ? true : false

  const accessToken = localStorage.getItem('accessToken');

  const logoutUser = async() => {
      try{
        const res = await axios.post(`http://localhost:8000/api/v1/user/logout`,{},{
          headers:{
            Authorization:`Bearer ${accessToken}`
          }
        })
        if(res.data.success){
          alert("Logout successfully")
          localStorage.removeItem("accessToken");
          dispatch(setUser(null))
          navigate('/login')
          
        }
      }catch(err){
        console.log(err);
      }
  }
    

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
      <div className="container">
        {/* Brand */}
        <Link className="navbar-brand" to="/">
          MyStore
        </Link>

        {/* Toggle button (mobile) */}
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* Navbar links */}
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-auto">
            <li className="nav-item">
              <Link className="nav-link" to="/">
                Home
              </Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link" to="/products">
                Products
              </Link>
            </li>

            <li className="nav-item">
              {
                user && <Link to={`/profile/${user._id}`} className="nav-link">Hello {user.firstName}</Link>
              }
            </li>

            <li className="nav-item">
              {
                admin && <Link to={`/dashboard/sales`} className="nav-link">Dashboard</Link>
              }
            </li>

            <li className="nav-item">
              <Link className="nav-link" to="/cart">
                Cart
              </Link>
            </li>

              <li className="nav-item">
                <Link className="nav-link">
                    {
                        user ? <button onClick={ () => logoutUser() } type="button" className="btn btn-danger">Logout</button> : <button type="button" onClick={ () => navigate("/login") } className="btn btn-primary btn-sm">Login</button>
                    }
                </Link>
            </li>

          </ul>

          

        </div>
      </div>
    </nav>
  );
};

export default Navbar;
