import axios from "axios";
import React from "react";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { setCart } from "../../redux/productSlice";

const ProductCard = ({allproducts}) => {

  const accessToken = localStorage.getItem('accessToken');
  
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const addToCart = async(productId) => {
    
    try{
        const res = await axios.post(`http://localhost:8000/api/v1/cart/add`,{productId},{
          headers:{
            Authorization : `Bearer ${accessToken}`
          }
        }) 
        console.log(res);
        
        if(res.data.success){
          alert("Product added to cart");
          dispatch(setCart(res.data.cart))
        }
    }catch(err){
      console.log(err);
      return false;
    }
  }

  return (
    <div className="card h-100 shadow-sm p-2">
      <img
        src={allproducts.productImages[0]?.url}
        className="card-img-top"
        alt={allproducts.productName}
        style={{ height: "180px", objectFit: "cover" }}
        onClick={ () => navigate(`/products/${allproducts._id}`) }
      />

      <div className="card-body">
        <h6 className="card-title">{allproducts.productName}</h6>
        <h6 className="fw-bold">₹{allproducts.productPrice}</h6>
      </div>

      <div className="card-footer bg-white border-0">
        <button onClick={ () => addToCart(allproducts._id) } className="btn btn-sm btn-primary w-100">Add to cart</button>
      </div>
    </div>
  );
};

export default ProductCard;
