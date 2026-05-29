import React from "react";
import { FaSearch, FaShoppingCart, FaUser } from "react-icons/fa";

function Navbar() {
  return (
    <header className="w-full bg-white shadow-sm fixed top-0 left-0 z-50">

      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

        {/* LOGO */}
        <div className="flex items-center gap-2">
          <span className="text-3xl">🍴</span>

          <h1 className="text-2xl font-bold text-blue-950">
            Nourriture
          </h1>
        </div>

        {/* NAVIGATION */}
        <nav className="hidden md:flex items-center gap-8 text-gray-600 font-medium">

          <a href="#Home" className="hover:text-green-500 transition">
            Home
          </a>

          <a href="#Apropos" className="hover:text-green-500 transition">
            Apropos
          </a>

          <a href="#Populaire" className="hover:text-green-500 transition">
            Populaire
          </a>

          <a href="#menu" className="hover:text-green-500 transition">
            Menu
          </a>

          <a href="#Commande" className="hover:text-green-500 transition">
            Commande
          </a>

          <a href="#blog" className="hover:text-green-500 transition">
            Blog
          </a>

        </nav>

        {/* ICONES */}
        <div className="flex items-center gap-4">

          <button className="bg-gray-100 p-3 rounded-md hover:bg-green-500 hover:text-white transition">
            <FaSearch />
          </button>

          <button className="bg-gray-100 p-3 rounded-md hover:bg-green-500 hover:text-white transition">
            <FaShoppingCart />
          </button>

          <button className="bg-gray-100 p-3 rounded-md hover:bg-green-500 hover:text-white transition">
            <FaUser />
          </button>

        </div>

      </div>

    </header>
  );
}

export default Navbar;