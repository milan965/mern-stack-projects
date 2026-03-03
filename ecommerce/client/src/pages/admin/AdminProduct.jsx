import axios from "axios";
import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { setProducts } from "../../../redux/productSlice";
import { useNavigate } from "react-router-dom";

const AdminProduct = () => {
  const accessToken = localStorage.getItem("accessToken");
  const dispatch = useDispatch();
  const { products } = useSelector((state) => state.product);
  const navigate = useNavigate();
  
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("");

  // 🔍 Filter products
  let filteredProducts = [...products];

  if (search) {
    filteredProducts = filteredProducts.filter((p) =>
      p.productName.toLowerCase().includes(search.toLowerCase())
    );
  }

  // 🔃 Sort products
  if (sort === "lowToHigh") {
    filteredProducts.sort(
      (a, b) => Number(a.productPrice) - Number(b.productPrice)
    );
  }

  if (sort === "highToLow") {
    filteredProducts.sort(
      (a, b) => Number(b.productPrice) - Number(a.productPrice)
    );
  }

  // const  handleProductDelete = async(id) => {
  //   try{
  //       let res = await axios.delete(`http://localhost:8000/api/v1/product/delete/${id}`,{
  //         headers:{
  //           Authorization:`Bearer ${accessToken}`
  //         }
  //       })
  //       if(res.data.success){
  //         alert("Product delete");
  //       }
  //   }catch(err){
  //     console.log(err);
  //     return false
  //   }
    
  // }

  const handleProductDelete = async (id) => {
  if (!window.confirm("Are you sure you want to delete this product?")) return;
  try {
    const res = await axios.delete(
      `http://localhost:8000/api/v1/product/delete/${id}`,
      {
        headers: {
          Authorization: `Bearer ${accessToken}`,
        },
      }
    );

    if (res.data.success) {
      const updatedProducts = products.filter(
        (product) => product._id !== id
      );
      dispatch(setProducts(updatedProducts));
      alert("Product deleted successfully");
    }
  } catch (err) {
    console.log(err);
    alert("Delete failed");
  }
};

  return (
    <div className="container-fluid">
      <div className="card shadow-sm p-4">
        <h4 className="fw-bold mb-4">Admin Products</h4>

        {/* 🔍 Search + Sort */}
        <div className="row mb-4">
          <div className="col-md-6">
            <input
              type="text"
              className="form-control"
              placeholder="Search product..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <div className="col-md-3">
            <select
              className="form-select"
              value={sort}
              onChange={(e) => setSort(e.target.value)}
            >
              <option value="">Sort by Price</option>
              <option value="lowToHigh">Low to High</option>
              <option value="highToLow">High to Low</option>
            </select>
          </div>
        </div>

        {/* 🧾 Product Table */}
        <div className="table-responsive">
          <table className="table table-hover align-middle">
            <thead className="table-dark">
              <tr>
                <th>#</th>
                <th>Image</th>
                <th>Name</th>
                <th>Brand</th>
                <th>Category</th>
                <th>Price</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {filteredProducts.length > 0 ? (
                filteredProducts.map((product, index) => (
                  <tr key={product._id}>
                    <td>{index + 1}</td>
                    <td>
                      <img
                        src={product.productImages?.[0]?.url}
                        alt="product"
                        className="rounded"
                        style={{
                          width: "50px",
                          height: "50px",
                          objectFit: "cover",
                        }}
                      />
                    </td>
                    <td>{product.productName}</td>
                    <td>{product.brand}</td>
                    <td>{product.category}</td>
                    <td className="fw-semibold">
                      ₹{product.productPrice}
                    </td>
                    <td>
                      <button onClick={ () => handleProductDelete(product._id) } className="btn btn-danger btn-sm">Delete</button>
                       <button
                          className="btn btn-warning btn-sm"
                          onClick={() => navigate(`/dashboard/edit-product/${product._id}`)}
                        >
                          Edit
                        </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="6" className="text-center py-4">
                    No products found
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AdminProduct;