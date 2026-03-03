import React from "react";

const FilterSidebar = ({
  allproducts,
  search,
  setSearch,
  brand,
  setBrand,
  category,
  setCategory,
  priceRange,
  setPriceRange,
}) => {
  const categories = ["All", ...new Set(allproducts.map(p => p.category))];
  const brands = ["All", ...new Set(allproducts.map(p => p.brand))];

  const handleMinChange = (e) => {
    const value = Number(e.target.value);
    if (value <= priceRange[1]) {
      setPriceRange([value, priceRange[1]]);
    }
  };

  const handleMaxChange = (e) => {
    const value = Number(e.target.value);
    if (value >= priceRange[0]) {
      setPriceRange([priceRange[0], value]);
    }
  };

  const resetFilter = () => {
    setSearch("");
    setCategory("All");
    setBrand("All");
    setPriceRange([0, 999999]);
  };

  return (
    <div className="card p-3 shadow-sm">
      <h6 className="mb-3 fw-bold">Filters</h6>

      {/* Search */}
      <input
        type="text"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="form-control mb-3"
        placeholder="Search..."
      />
      <hr />
      {/* low to high & high to low */}

      <select className="form-control" onValueChange={(value) => setSortOrder(value)}>
          <option value="">select</option>
          <option value="lowToHigh">Low To High</option>
          <option value="highToLow">High To Low</option>
      </select>
      <hr />

      {/* Category */}
      <label className="form-label fw-semibold">Category</label>
      {categories.map((item, index) => (
        <div className="form-check" key={index}>
          <input
            className="form-check-input"
            type="radio"
            name="category"
            id={`cat-${index}`}
            value={item}
            checked={category === item}
            onChange={(e) => setCategory(e.target.value)}
          />
          <label className="form-check-label" htmlFor={`cat-${index}`}>
            {item}
          </label>
        </div>
      ))}

      {/* Brand */}
      <div className="mt-3">
        <label className="form-label fw-semibold">Brand</label>
        <select
          className="form-select"
          value={brand}
          onChange={(e) => setBrand(e.target.value)}
        >
          {brands.map((b, index) => (
            <option key={index} value={b}>
              {b}
            </option>
          ))}
        </select>
      </div>

      {/* Price Range */}
      <div className="mt-3">
        <label className="form-label fw-semibold">Price Range</label>

        <div className="d-flex justify-content-between mb-2">
          <span>₹{priceRange[0]}</span>
          <span className="fw-bold">₹{priceRange[1]}</span>
        </div>

        <div className="d-flex gap-2 mb-2">
          <input
            type="number"
            value={priceRange[0]}
            onChange={handleMinChange}
            className="form-control"
          />
          <input
            type="number"
            value={priceRange[1]}
            onChange={handleMaxChange}
            className="form-control"
          />
        </div>

        <input
          type="range"
          min="0"
          max="999999"
          step="100"
          value={priceRange[0]}
          onChange={handleMinChange}
          className="form-range"
        />
        <input
          type="range"
          min="0"
          max="999999"
          step="100"
          value={priceRange[1]}
          onChange={handleMaxChange}
          className="form-range"
        />
      </div>

      <hr />

      <button className="btn btn-success w-100" onClick={resetFilter}>
        Reset Filter
      </button>
    </div>
  );
};

export default FilterSidebar;
