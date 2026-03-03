import React, { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import FilterSidebar from "../components/FilterSidebar";
import axios from "axios";
import ProductCard from "../components/ProductCard";
import { useDispatch, useSelector } from "react-redux";
import { setProducts } from "../../redux/productSlice";

const Product = () => {
  const {products} = useSelector(state => state.product);

  

  const [allproducts, setAllProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [search,setSearch] = useState("");
  const [category,setCategory] = useState("All");
  const [brand,setBrand] = useState("All")
  const [priceRange,setPriceRange] = useState([0,9999999]);
  const [sortOrder,setSortOrder] = useState('');
  const dispatch = useDispatch();
  

  const getProducts = async () => {
    try {
      setLoading(true);
      const res = await axios.get("http://localhost:8000/api/v1/product/getallproducts");
      if (res.data.success) {
        setAllProducts(res.data.products);
        dispatch(setProducts(res.data.products))

      }
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };


  useEffect(()=>{
    if(allproducts.length === 0) return;

    let filtered = [...allproducts];

    if(search.trim() !== ""){
      filtered = filtered.filter(p => p.productName?.toLowerCase().includes(search.toLowerCase()))
    }

    if(category !== "All"){
      filtered = filtered.filter(p => p.category === category)
    }

    if(brand !== "All"){
      filtered = filtered.filter(p => p.brand === brand)
    }

    filtered = filtered.filter(p => p.productPrice >= priceRange[0] && p.productPrice <= priceRange[1])

    if(sortOrder === "lowToHigh"){
      filtered.sort((a,b)=>a.productPrice - b.productPrice)
    }else if(sortOrder === "highToLow"){
      filtered.sort((a,b)=>b.productPrice - a.productPrice)
    }

    dispatch(setProducts(filtered))
    
  },[search,category,brand,sortOrder,priceRange,allproducts,dispatch])

  useEffect(() => {
    getProducts();
  }, []);

  return (
    <>
      <Navbar />

      <div className="container-fluid mt-4">
        <div className="row">
          {/* Sidebar */}
          <div className="col-md-3 col-lg-3">
            <FilterSidebar 
                allproducts={allproducts} 
                search={search}
                setSearch={setSearch}
                brand={brand}
                setBrand={setBrand}
                category={category}
                setCategory={setCategory}
                priceRange={priceRange}
                setPriceRange={setPriceRange}
            />
          </div>

          {/* Product Grid */}
          <div className="col-md-9 col-lg-9">
            {loading ? (
              <h5>Loading products...</h5>
            ) : allproducts.length === 0 ? (
              <h5>No products found</h5>
            ) : (
              <div className="row">
                {products.map((product) => (
                  <div className="col-sm-6 col-md-4 col-lg-3 mb-4" key={product._id}>
                      <ProductCard allproducts={product}/>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
};

export default Product;
