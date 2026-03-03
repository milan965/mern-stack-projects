import React from "react";
import { useDispatch, useSelector } from "react-redux";
import Navbar from "../components/Navbar";
import axios from "axios";
import { setCart } from "../../redux/productSlice";
import { useNavigate } from "react-router-dom";

const Cart = () => {
  const { cart } = useSelector((state) => state.product);

  const API = "http://localhost:8000/api/v1/cart";
  const accessToken = localStorage.getItem('accessToken');
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleUpdateQuantity = async(productId,type) => {
      try{
        const res = await axios.put(`${API}/update`,{productId,type},{
          headers:{
            Authorization : `Bearer ${accessToken}`
          }
        })
        if(res.data.success){
            dispatch(setCart(res.data.cart));

        }
      }catch(err){
        console.log(err);
        return false;
      }
  }

  const handleDelete = async(productId) => {
    try{
      const res = await axios.delete(`${API}/remove`,{
        headers:{
          Authorization : `Bearer ${accessToken}`
        },
        data:{productId}
      })
      if(res.data.success){
        dispatch(setCart(res.data.cart));
        alert("Product remove cart")
      }
    }catch(err){
      console.log(err);
      return false;
    }
  }

   return (
    <>
      <Navbar />

      <div className="container mt-4">
        <h4 className="fw-bold mb-4">My Cart</h4>

        {!cart || cart.items.length === 0 ? (
          <div className="alert alert-warning text-center">
            Your cart is empty 🛒
          </div>
        ) : (
          <div className="row">
            {/* Cart Items */}
            <div className="col-md-8">
              {cart.items.map((item) => (
                <div
                  key={item.productId._id}
                  className="card mb-3 shadow-sm"
                >
                  <div className="row g-0 align-items-center">
                    <div className="col-md-3">
                      <img
                        src={item.productId.productImages?.[0]?.url}
                        alt={item.productId.productName}
                        className="img-fluid rounded"
                        style={{ height: "120px", objectFit: "cover" }}
                      />
                    </div>

                    <div className="col-md-5">
                      <div className="card-body">
                        <h6>{item.productId.productName}</h6>
                        <p className="mb-1 text-muted">
                          Price: ₹{item.price}
                        </p>

                        {/* Quantity Controls */}
                        <div className="d-flex align-items-center gap-2">
                          <button onClick={ () => handleUpdateQuantity(item.productId._id,'decrease') }
                            className="btn btn-outline-secondary btn-sm"
                          >
                            −
                          </button>

                          <span className="fw-bold">{item.quantity}</span>

                          <button onClick={ () => handleUpdateQuantity(item.productId._id,'increase') }
                            className="btn btn-outline-secondary btn-sm"
                          >
                            +
                          </button>
                        </div>
                      </div>
                    </div>

                    <div className="col-md-4 text-center">
                      <h6 className="fw-bold">
                        ₹{item.price * item.quantity}
                      </h6>

                      <button onClick={ () => handleDelete(item.productId._id) }
                        className="btn btn-sm btn-danger mt-2"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Summary */}
            <div className="col-md-4">
              <div className="card shadow-sm p-3">
                <h5 className="fw-bold">Price Details</h5>
                <hr />
                <p className="d-flex justify-content-between">
                  <span>Total Items</span>
                  <span>{cart.items.length}</span>
                </p>
                <p className="d-flex justify-content-between fw-bold">
                  <span>Total Price</span>
                  <span>₹{cart.totalPrice}</span>
                </p>

                <button onClick={ () => navigate('/products') } className="btn btn-success w-100 mt-3">
                  Continue Shopping
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </>
  );
  
};

export default Cart;
