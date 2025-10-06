import React from "react";
import { useCart } from "../context/CartContext";
import { Link } from "react-router-dom";

const Navbar = () => {
  const { cartItems } = useCart();
  const totalQty = cartItems.reduce((acc, item) => acc + item.qty, 0);

  return (
    <nav className="bg-blue-600 text-white p-4 flex justify-between items-center">
      <Link to="/" className="text-2xl font-bold">MyShop</Link>
      <Link to="/cart" className="relative">
        Cart
        {totalQty > 0 && (
          <span className="absolute -top-2 -right-4 bg-red-500 text-white text-sm rounded-full px-2 py-0.5">
            {totalQty}
          </span>
        )}
      </Link>
    </nav>
  );
};

export default Navbar;
