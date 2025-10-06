import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { useCart } from "../context/CartContext";
import Loader from "../components/Loader";

const ProductDetail = () => {
  const { id } = useParams();
  const { addToCart } = useCart();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProduct = async () => {
      const res = await fetch(`https://fakestoreapi.com/products/${id}`);
      const data = await res.json();
      setProduct(data);
      setLoading(false);
    };
    fetchProduct();
  }, [id]);

  if (loading) return <Loader />;
  if (!product) return <p className="text-center mt-10">Product not found</p>;

  return (
    <div className="max-w-5xl mx-auto flex flex-col md:flex-row gap-8 p-6 bg-white rounded-lg shadow-md mt-6">
      <img
        src={product.image}
        alt={product.title}
        className="h-80 w-full md:w-1/2 object-contain"
      />
      <div className="flex flex-col justify-between md:w-1/2">
        <div>
          <h1 className="text-3xl font-bold mb-4">{product.title}</h1>
          <p className="text-green-700 text-2xl font-semibold mb-4">
            ₹{product.price}
          </p>
          <p className="mb-6 text-gray-700">{product.description}</p>
        </div>
        <button
          onClick={() => addToCart(product)}
          className="btn-primary w-full md:w-auto"
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
};

export default ProductDetail;
