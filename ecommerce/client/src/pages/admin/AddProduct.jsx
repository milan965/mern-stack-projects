import axios from "axios";
import React, { useState } from "react";
import { setProducts } from "../../../redux/productSlice";
import { useDispatch, useSelector } from "react-redux";

const AddProduct = () => {
  const accessToken = localStorage.getItem("accessToken");
  const { products } = useSelector((state) => state.product);
  const dispatch = useDispatch();
  const [productData, setProductData] = useState({
    productName: "",
    productPrice: "",
    productDesc: "",
    brand: "",
    category: "",
  });

  const [images, setImages] = useState([]);

  // Handle text inputs
  const handleChange = (e) => {
    const { name, value } = e.target;
    setProductData({
      ...productData,
      [name]: value,
    });
  };

  // Handle image upload
  const handleImageChange = (e) => {
    setImages([...e.target.files]);
  };

  const handleRemoveImage = (index) => {
      const updatedImages = images.filter((_, i) => i !== index);
      setImages(updatedImages);
  };

  // Submit form
  const handleSubmit = async (e) => {
    e.preventDefault();

    const formData = new FormData();
    formData.append("productName", productData.productName);
    formData.append("productPrice", productData.productPrice);
    formData.append("productDesc", productData.productDesc);
    formData.append("brand", productData.brand);
    formData.append("category", productData.category);

    if (images.length === 0) {
      alert("Please select at lease one image");
      return false;
    }

    images.forEach((img) => {
      formData.append("files", img);
    });

    try {
      const res = await axios.post(
        `http://localhost:8000/api/v1/product/add`,
        formData,
        {
          headers: {
            Authorization: `Bearer ${accessToken}`,
          },
        },
      );
      if (res.data.success) {
        dispatch(setProducts([...products, res.data.product]));
        alert("Product add");
      }
    } catch (err) {
      console.log(err);
      return false;
    }
  };

  return (
    <div className="container-fluid">
      <div className="card shadow-sm p-4">
        <h4 className="mb-4 fw-bold">Add New Product</h4>

        <form onSubmit={handleSubmit}>
          {/* Product Name */}
          <div className="mb-3">
            <label className="form-label fw-semibold">Product Name</label>
            <input
              type="text"
              className="form-control"
              name="productName"
              value={productData.productName}
              onChange={handleChange}
              placeholder="Enter product name"
              required
            />
          </div>

          {/* Price */}
          <div className="mb-3">
            <label className="form-label fw-semibold">Product Price</label>
            <input
              type="number"
              className="form-control"
              name="productPrice"
              value={productData.productPrice}
              onChange={handleChange}
              placeholder="Enter price"
              required
            />
          </div>

          {/* Brand */}
          <div className="mb-3">
            <label className="form-label fw-semibold">Brand</label>
            <input
              type="text"
              className="form-control"
              name="brand"
              value={productData.brand}
              onChange={handleChange}
              placeholder="Brand name"
              required
            />
          </div>

          {/* Category (Input, NOT select) */}
          <div className="mb-3">
            <label className="form-label fw-semibold">Category</label>
            <input
              type="text"
              className="form-control"
              name="category"
              value={productData.category}
              onChange={handleChange}
              placeholder="Enter category"
              required
            />
          </div>

          {/* Description */}
          <div className="mb-3">
            <label className="form-label fw-semibold">
              Product Description
            </label>
            <textarea
              className="form-control"
              rows="4"
              name="productDesc"
              value={productData.productDesc}
              onChange={handleChange}
              placeholder="Product description"
              required
            />
          </div>

          {/* Image Upload */}
          <div className="mb-3">
            <label className="form-label fw-semibold">Product Images</label>
            <input
              type="file"
              className="form-control"
              multiple
              accept="image/*"
              onChange={handleImageChange}
            />
          </div>

          {/* Image Preview */}
          {images.length > 0 && (
            <div className="mb-3 d-flex gap-3 flex-wrap">
              {images.map((img, index) => (
                <div key={index} className="position-relative">
                  <img
                    src={URL.createObjectURL(img)}
                    alt="preview"
                    className="rounded border shadow-sm"
                    style={{
                      width: "80px",
                      height: "80px",
                      objectFit: "cover",
                    }}
                  />

                  {/* Remove Button */}
                  <button
                    type="button"
                    className="btn btn-danger btn-sm position-absolute top-0 end-0 rounded-circle"
                    style={{ transform: "translate(30%, -30%)" }}
                    onClick={() => handleRemoveImage(index)}
                  >
                    &times;
                  </button>
                </div>
              ))}
            </div>
          )}

          {/* Submit */}
          <button className="btn btn-primary px-4">Add Product</button>
        </form>
      </div>
    </div>
  );
};

export default AddProduct;
