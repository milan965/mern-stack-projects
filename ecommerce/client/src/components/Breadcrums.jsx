import { Link } from "react-router-dom";

const Breadcrums = ({ product }) => {
  return (
    <nav>
      <Link to="/">Home</Link> /{" "}
      <Link to="/products">Products</Link> /{" "}
      <span>{product.productName}</span>
    </nav>
  );
};

export default Breadcrums;