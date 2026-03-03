import React, { useEffect, useState } from "react";

const ProductImg = ({ images = [] }) => {
  const [mainImg, setMainImg] = useState("");

  useEffect(() => {
    if (images.length > 0) {
      setMainImg(images[0].url);
    }
  }, [images]);

  if (images.length === 0) {
    return (
      <div className="text-center text-muted">
        No images available
      </div>
    );
  }

  return (
    <div className="row">
      {/* Thumbnails */}
      <div className="col-2 d-flex flex-column gap-2">
        {images.map((img, index) => (
          <img
            key={index}
            src={img.url}
            alt="thumbnail"
            onClick={() => setMainImg(img.url)}
            className={`img-fluid rounded border ${
              mainImg === img.url ? "border-primary border-2" : ""
            }`}
            style={{
              cursor: "pointer",
              height: "70px",
              objectFit: "cover",
            }}
          />
        ))}
      </div>

      {/* Main Image */}
      <div className="col-10">
        <div className="border rounded d-flex justify-content-center align-items-center p-3">
          <img
            src={mainImg}
            alt="product"
            className="img-fluid"
            style={{
              maxHeight: "420px",
              objectFit: "contain",
            }}
          />
        </div>
      </div>
    </div>
  );
};

export default ProductImg;