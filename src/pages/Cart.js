import React from "react";
import { useCart } from "../context/CartContext";

const Cart = () => {
  const { cartItems, increaseQty, decreaseQty, removeFromCart } = useCart();
  const totalPrice = cartItems.reduce((acc, item) => acc + item.price * item.qty, 0);

  return (
    <div className="p-6 max-w-5xl mx-auto">
      <h2 className="text-2xl font-bold mb-4">Your Cart</h2>
      {cartItems.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        <>
          <ul>
            {cartItems.map((item) => (
              <li key={item.id} className="flex items-center justify-between border-b py-3">
                <div className="flex items-center space-x-3">
                  <img src={item.image} alt={item.title} className="w-16 h-16 object-contain" />
                  <div>
                    <h3 className="font-semibold">{item.title}</h3>
                    <p>₹{item.price}</p>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <button onClick={() => decreaseQty(item.id)} className="btn-secondary px-2">-</button>
                  <span>{item.qty}</span>
                  <button onClick={() => increaseQty(item.id)} className="btn-secondary px-2">+</button>
                </div>
                <button onClick={() => removeFromCart(item.id)} className="text-red-500 font-bold">Remove</button>
              </li>
            ))}
          </ul>
          <h3 className="text-xl font-bold mt-6">Total: ₹{totalPrice.toFixed(2)}</h3>
        </>
      )}
    </div>
  );
};

export default Cart;
