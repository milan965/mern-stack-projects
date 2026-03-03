import React from "react";
import Navbar from "../components/Navbar";
import Breadcrums from "../components/Breadcrums";
import ProductImg from "../components/ProductImg";
import ProductDesc from "../components/ProductDesc";
import { useParams } from "react-router-dom";
import { useSelector } from "react-redux";

const SingleProduct = () => {
  const { id } = useParams();
  const { products } = useSelector((state) => state.product);

  const product = products?.find((item) => item._id === id);

  if (!product) {
    return (
      <>
        <Navbar />
        <div className="container mt-5">
          <h5>Product not found</h5>
        </div>
      </>
    );
  }

  return (
    <>
      <Navbar />

      <div className="container mt-3">
        {/* Breadcrumb */}
        <Breadcrums product={product} />

        {/* Product Section */}
        <div className="row mt-4">
          {/* Left: Images */}
          <div className="col-md-5">
            <ProductImg images={product.productImages} />
          </div>

          {/* Right: Product Details */}
          <div className="col-md-7">
            <ProductDesc product={product} />
          </div>
        </div>
      </div>
    </>
  );
};

export default SingleProduct;