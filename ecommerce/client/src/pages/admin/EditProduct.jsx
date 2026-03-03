import axios from "axios";
import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useParams } from "react-router-dom";
import { setProducts } from "../../../redux/productSlice";

const EditProduct = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const accessToken = localStorage.getItem("accessToken");

  const { products } = useSelector((state) => state.product);
  const product = products.find((p) => p._id === id);

  const [productData, setProductData] = useState({
    productName: "",
    productPrice: "",
    productDesc: "",
    brand: "",
    category: "",
  });

  const [existingImages, setExistingImages] = useState([]);
  const [removedImages, setRemovedImages] = useState([]);
  const [newImages, setNewImages] = useState([]);

  // Prefill data
  useEffect(() => {
    if (product) {
      setProductData({
        productName: product.productName,
        productPrice: product.productPrice,
        productDesc: product.productDesc,
        brand: product.brand,
        category: product.category,
      });
      setExistingImages(product.productImages);
    }
  }, [product]);

  // Handle text change
  const handleChange = (e) => {
    const { name, value } = e.target;
    setProductData({ ...productData, [name]: value });
  };

  // Remove existing image
  const handleRemoveExistingImage = (img) => {
    setExistingImages(existingImages.filter(i => i._id !== img._id));
    setRemovedImages([...removedImages, img.public_id]);
  };

  // New image upload
  const handleNewImages = (e) => {
    setNewImages([...e.target.files]);
  };

  // Remove new image preview
  const removeNewImage = (index) => {
    setNewImages(newImages.filter((_, i) => i !== index));
  };

  // Submit update
  const handleSubmit = async (e) => {
    e.preventDefault();

    const formData = new FormData();

    Object.keys(productData).forEach(key => {
      formData.append(key, productData[key]);
    });

    formData.append("removeImages", JSON.stringify(removedImages));

    newImages.forEach(img => {
      formData.append("files", img);
    });

    try {
      const res = await axios.put(
        `http://localhost:8000/api/v1/product/update/${id}`,
        formData,
        {
          headers: {
            Authorization: `Bearer ${accessToken}`,
          },
        }
      );

      if (res.data.success) {
        const updatedProducts = products.map(p =>
          p._id === id ? res.data.product : p
        );

        dispatch(setProducts(updatedProducts));
        alert("Product updated successfully");
        navigate("/dashboard/products");
      }
    } catch (err) {
      console.log(err);
      alert("Update failed");
    }
  };

  if (!product) return <p>Product not found</p>;

  return (
    <div className="container-fluid">
      <div className="card shadow-sm p-4">
        <h4 className="mb-4 fw-bold">Edit Product</h4>

        <form onSubmit={handleSubmit}>
          {/* Inputs */}
          {["productName", "productPrice", "brand", "category"].map(field => (
            <div className="mb-3" key={field}>
              <label className="form-label fw-semibold">{field}</label>
              <input
                type={field === "productPrice" ? "number" : "text"}
                className="form-control"
                name={field}
                value={productData[field]}
                onChange={handleChange}
                required
              />
            </div>
          ))}

          <div className="mb-3">
            <label className="form-label fw-semibold">Description</label>
            <textarea
              className="form-control"
              rows="4"
              name="productDesc"
              value={productData.productDesc}
              onChange={handleChange}
            />
          </div>

          {/* Existing Images */}
          <h6 className="fw-bold">Existing Images</h6>
          <div className="d-flex gap-3 flex-wrap mb-3">
            {existingImages.map((img) => (
              <div key={img._id} className="position-relative">
                <img
                  src={img.url}
                  alt=""
                  className="rounded border"
                  style={{ width: "80px", height: "80px", objectFit: "cover" }}
                />
                <button
                  type="button"
                  className="btn btn-danger btn-sm position-absolute top-0 end-0 rounded-circle"
                  onClick={() => handleRemoveExistingImage(img)}
                >
                  &times;
                </button>
              </div>
            ))}
          </div>

          {/* New Images */}
          <div className="mb-3">
            <label className="form-label fw-semibold">Add New Images</label>
            <input
              type="file"
              multiple
              className="form-control"
              onChange={handleNewImages}
            />
          </div>

          {/* New Image Preview */}
          <div className="d-flex gap-3 flex-wrap">
            {newImages.map((img, index) => (
              <div key={index} className="position-relative">
                <img
                  src={URL.createObjectURL(img)}
                  alt=""
                  className="rounded border"
                  style={{ width: "80px", height: "80px", objectFit: "cover" }}
                />
                <button
                  type="button"
                  className="btn btn-danger btn-sm position-absolute top-0 end-0 rounded-circle"
                  onClick={() => removeNewImage(index)}
                >
                  &times;
                </button>
              </div>
            ))}
          </div>

          <button className="btn btn-success mt-4 px-4">
            Update Product
          </button>
        </form>
      </div>
    </div>
  );
};

export default EditProduct;