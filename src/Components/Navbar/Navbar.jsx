import { NavLink } from "react-router-dom";
import { FaShoppingCart } from "react-icons/fa";
import { GiHamburgerMenu } from "react-icons/gi";
import { RxCross2 } from "react-icons/rx";
import { useState } from "react";

export const Navbar = ({ cart, username }) => {
  const [isopen, setIsOpen] = useState(false);

  const ToggleOpen = () => setIsOpen(!isopen);
  const ToggleClose = () => setIsOpen(false);

  return (
    <header className="bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 shadow-md fixed top-0 z-20 w-full border-b border-gray-700">
      <div className="container mx-auto flex justify-between items-center py-4 px-6 lg:px-12">
        {/* Logo */}
        <h3 className="font-extrabold text-3xl tracking-tight text-white cursor-pointer">
          Iqra<span className="text-indigo-400">Shop</span>
        </h3>

        {/* Desktop Menu */}
        <ul className="hidden md:flex items-center gap-10 text-lg font-medium text-gray-200">
          <NavLink to="/home">
            <li className="hover:text-white transition-colors duration-200 cursor-pointer">
              Home
            </li>
          </NavLink>
          <NavLink to="/AllProducts">
            <li className="hover:text-white transition-colors duration-200 cursor-pointer">
              All Products
            </li>
          </NavLink>
          <NavLink to="/About">
            <li className="hover:text-white transition-colors duration-200 cursor-pointer">
              About
            </li>
          </NavLink>
          <NavLink to="/Contact">
            <li className="hover:text-white transition-colors duration-200 cursor-pointer">
              Contact
            </li>
          </NavLink>
        </ul>

        {/* Right Actions */}
        <div className="flex items-center gap-5">
          {/* Login / Username */}
          <NavLink to="/Login">
            <button className="bg-gradient-to-r from-indigo-500 to-purple-600 text-white px-5 py-2 rounded-xl font-semibold shadow-md hover:opacity-90 transition">
              {username ? username : "Login"}
            </button>
          </NavLink>

          {/* Cart */}
          <NavLink to="/cart">
            <div className="relative cursor-pointer">
              <FaShoppingCart
                size={28}
                className="text-gray-300 hover:text-white transition"
              />
              {cart.length > 0 && (
                <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs font-bold rounded-full px-2 py-0.5 shadow">
                  {cart.length}
                </span>
              )}
            </div>
          </NavLink>

          {/* Mobile Hamburger */}
          <button
            className="md:hidden p-2 rounded-lg hover:bg-gray-700 transition"
            onClick={ToggleOpen}
          >
            <GiHamburgerMenu size={25} className="text-gray-200" />
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isopen && (
        <div className="absolute top-0 left-0 w-full h-screen bg-gradient-to-br from-gray-900 to-gray-800 text-white flex flex-col items-center justify-center gap-10 text-2xl font-semibold z-30 transition">
          <button
            className="absolute top-6 right-6 p-2 rounded-full bg-white/20 hover:bg-white/30 transition"
            onClick={ToggleClose}
          >
            <RxCross2 size={32} />
          </button>
          <NavLink to="/home" onClick={ToggleClose} className="hover:underline">
            Home
          </NavLink>
          <NavLink
            to="/AllProducts"
            onClick={ToggleClose}
            className="hover:underline"
          >
            All Products
          </NavLink>
          <NavLink
            to="/About"
            onClick={ToggleClose}
            className="hover:underline"
          >
            About
          </NavLink>
          <NavLink
            to="/Contact"
            onClick={ToggleClose}
            className="hover:underline"
          >
            Contact
          </NavLink>
        </div>
      )}
    </header>
  );
};
