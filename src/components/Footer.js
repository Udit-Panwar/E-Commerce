import React from "react";

const Footer = () => {
  return (
    <footer className="bg-gray-800 text-white mt-12">
      <div className="max-w-7xl mx-auto px-6 py-8 grid grid-cols-1 md:grid-cols-3 gap-6">
        <div>
          <h3 className="text-lg font-bold mb-3">About MyShop</h3>
          <p className="text-gray-400 text-sm">
            MyShop is a demo e-commerce website built with React and Tailwind CSS.
          </p>
        </div>
        <div>
          <h3 className="text-lg font-bold mb-3">Quick Links</h3>
          <ul className="text-gray-400 text-sm space-y-1">
            <li><a href="/" className="hover:text-white">Home</a></li>
            <li><a href="/cart" className="hover:text-white">Cart</a></li>
            <li><a href="/" className="hover:text-white">Products</a></li>
            <li><a href="/" className="hover:text-white">Contact</a></li>
          </ul>
        </div>
        <div>
          <h3 className="text-lg font-bold mb-3">Contact</h3>
          <p className="text-gray-400 text-sm">Email: support@myweb.com</p>
          <p className="text-gray-400 text-sm">Phone: +91 12345 56328</p>
          <p className="text-gray-400 text-sm">Address: 123 React Street, India</p>
        </div>
      </div>
      <div className="bg-gray-900 text-gray-400 text-center text-sm py-4">
        &copy; {new Date().getFullYear()} MyShop. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
