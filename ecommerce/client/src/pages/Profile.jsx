import React, { useState } from "react";
import Navbar from "../components/Navbar";
import { useDispatch, useSelector } from "react-redux";
import { useParams } from "react-router-dom";
import userlogo from '../assets/user-3296.png'
import axios from "axios";
import { setUser } from "../../redux/userSlice";

const Profile = () => {

  const user = useSelector(state => state.user.user);
  const params = useParams();
  const userId = params.userId;
  
  const [updateUser,setUpdateUser] = useState({
    firstName : user?.firstName,
    lastName : user?.lastName,
    email : user?.email,
    phoneNo:user?.phoneNo,
    address : user?.address,
    city : user?.city,
    zipCode : user?.zipCode,
    profilePic : user?.profilePic,
    role : user?.role
  })

  const  dispatch = useDispatch();
  const [file,setFile] = useState(null)

  const handleChange = (e) => {
    setUpdateUser({
      ...updateUser,
      [e.target.name] : e.target.value
    })
  }

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0]
    setFile(selectedFile)
    setUpdateUser({
      ...updateUser,
      profilePic : URL.createObjectURL(selectedFile)  //priview only
    })
  }
  

  const handleSubmit = async(e) => {
    e.preventDefault()

    const accessToken = localStorage.getItem('accessToken');

    try{
      //use formdata for text + file
      const formData = new FormData();
      formData.append("firstName",updateUser.firstName)
      formData.append("lastName",updateUser.lastName)
      formData.append("email",updateUser.email)
      formData.append("phoneNo",updateUser.phoneNo)
      formData.append("address",updateUser.address)
      formData.append("city",updateUser.city)

      if(file){
        formData.append("avatar",file);
      }

      console.log(formData);
      

      const res = await axios.put(`http://localhost:8000/api/v1/user/updateprofile/${userId}`,formData,{
        headers:{
          Authorization:`Bearer ${accessToken}`,
          "Content-Type":"multipart/form-data"
        }
      })

      if(res.data.success){
        alert("profile successfully update") //profile successsfully done frontend backend side
        dispatch(setUser(res.data.user))
      }

    }catch(err){
      console.log(err);
      
    }
  }
  

  return (
    <>
      <Navbar />
      <div className="container py-5">
        <div className="row">
          {/* Profile Picture */}
          <div className="col-md-4 mb-4">
            <div className="card shadow text-center p-4">
              <img
                src={updateUser?.profilePic || userlogo}
                alt="Profile"
                className="rounded-circle mx-auto mb-3"
                width="150"
                height="150"
              />

              <h5 className="mb-1">John Doe</h5>
              <p className="text-muted">john@example.com</p>

              <input type="file" onChange={handleFileChange} className="form-control mt-3" />

              <button className="btn btn-outline-primary mt-3">
                Change Picture
              </button>
            </div>
          </div>

          {/* Profile Form */}
          <div className="col-md-8">
            <div className="card shadow p-4">
              <h4 className="mb-4">Profile Information</h4>

              <form onSubmit={handleSubmit}>
                <div className="row">
                  <div className="col-md-6 mb-3">
                    <label className="form-label">First Name</label>
                    <input
                      type="text"
                      className="form-control"
                      placeholder="First name"
                      name="firstName"
                      value={updateUser.firstName}
                      onChange={handleChange}
                    />
                  </div>

                  <div className="col-md-6 mb-3">
                    <label className="form-label">Last Name</label>
                    <input
                      type="text"
                      className="form-control"
                      placeholder="Last name"
                      name="lastName"
                      value={updateUser.lastName}
                      onChange={handleChange}
                    />
                  </div>
                </div>

                <div className="mb-3">
                  <label className="form-label">Email</label>
                  <input
                    type="email"
                    className="form-control"
                    placeholder="Email"
                    disabled
                     name="email"
                     value={updateUser.email}
                     onChange={handleChange}
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label">Phone Number</label>
                  <input
                    type="text"
                    className="form-control"
                    placeholder="Phone number"
                    name="phoneNo"
                     value={updateUser.phoneNo}
                     onChange={handleChange}
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label">Address</label>
                  <input
                    type="text"
                    className="form-control"
                    placeholder="Street address"
                    name="address"
                     value={updateUser.address}
                     onChange={handleChange}
                  />
                </div>

                <div className="row">
                  <div className="col-md-12 mb-3">
                    <label className="form-label">City</label>
                    <input
                      type="text"
                      className="form-control"
                      placeholder="City"
                      name="city"
                     value={updateUser.city}
                     onChange={handleChange}
                    />
                  </div>

                 
                </div>

                <div className="text-end">
                  <button className="btn btn-primary">Save Changes</button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Profile;
