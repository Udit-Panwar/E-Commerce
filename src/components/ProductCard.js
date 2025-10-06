import React from "react";
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

const ProductCard = ({ product }) => {
  const { addToCart } = useCart();

  return (
    <div className="product-card bg-white rounded-lg shadow p-4">
      <Link to={`/product/${product.id}`}>
        <img
          src={product.image}
          alt={product.title}
          className="w-full h-40 object-contain mb-3"
        />
        <h3 className="text-sm font-semibold truncate">{product.title}</h3>
        <p className="text-lg font-bold text-blue-600">₹{product.price}</p>
      </Link>
      <button
        onClick={() => addToCart(product)}
        className="btn-primary mt-3 w-full"
      >
        Add to Cart
      </button>
    </div>
  );
};

export default ProductCard;
