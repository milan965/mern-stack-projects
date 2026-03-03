import axios from "axios";
import React from "react";
import { useDispatch } from "react-redux";
import { setCart } from "../../redux/productSlice";
import { useNavigate } from "react-router-dom";

const ProductDesc = ({ product }) => {
  
  const accessToken = localStorage.getItem('accessToken');
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const addToCart = async(productId) => {
    try{
      const res = await axios.post(`http://localhost:8000/api/v1/cart/add`,{productId},{
        headers:{
          Authorization:`Bearer ${accessToken}`
        }
      })
      if(res.data.success){
        dispatch(setCart(res.data.cart));
        alert("success add cart")
        navigate('/cart')
        
      }
    }catch(err){
      console.log(err); 
    }
  }


  return (
    <div className="card shadow-lg border-0 p-4">
      {/* Product Title */}
      <h4 className="fw-bold mb-2">{product.productName}</h4>

      {/* Brand & Category */}
      <div className="mb-2">
        <span className="badge bg-secondary me-2">{product.brand}</span>
        <span className="badge bg-info text-dark">{product.category}</span>
      </div>

  

      {/* Price */}
      <h3 className="text-success fw-bold mb-3">
        ₹{product.productPrice}
      </h3>

     

      {/* Description */}
      <p className="text-muted mb-4" style={{ lineHeight: "1.7" }}>
        {product.productDesc}
      </p>

      {/* Quantity Selector */}
      <div className="d-flex align-items-center gap-3 mb-4">
        <label className="fw-semibold">Quantity:</label>
        <input type="number" className="form-control w-25" defaultValue={1}/>
      </div>

      {/* Buttons */}
      <div className="d-flex gap-3">
        <button onClick={ () => addToCart(product._id) } className="btn btn-warning w-50 fw-bold">
          Add to Cart
        </button>
      </div>

      {/* Extra Info */}
      <hr className="my-4" />

      <ul className="list-unstyled text-muted small">
        <li>✔ Free delivery</li>
        <li>✔ 7 days replacement</li>
        <li>✔ Secure payment</li>
      </ul>
    </div>
  );
};

export default ProductDesc;