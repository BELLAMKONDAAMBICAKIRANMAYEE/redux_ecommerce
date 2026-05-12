import { useDispatch } from "react-redux";

import { addToCart } from "../store/Slices/CartSlice";

import { Link } from "react-router-dom";

function ProductCard({ product }) {

  const dispatch = useDispatch();

  return (
    <div
      style={{
        border: "1px solid black",
        margin: "20px",
        padding: "20px",
      }}
    >

      <img
        src={product.image}
        width="100"
      />

      <h3>{product.title}</h3>

      <h2>${product.price}</h2>

      <button
        onClick={() => dispatch(addToCart(product))}
      >
        Add To Cart
      </button>

      <br />
      <br />

      <Link to={`/product/${product.id}`}>
        View Details
      </Link>

    </div>
  );
}

export default ProductCard;