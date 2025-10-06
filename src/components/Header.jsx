import React from "react";
import { Menu } from "lucide-react";
import logo from "/logo.png";

const Header = () => {
  return (
    <header className="bg-primary text-black shadow-md sticky top-0 z-50">
      <div className="container mx-auto px-6 py-4 flex justify-between items-center">
        <img src={logo} alt="Ivorywoo Logo" className="h-10" />
        <nav className="hidden md:flex space-x-8">
          <a href="#about" className="hover:text-gray-300">
            About Us
          </a>
          <a href="#mission" className="hover:text-gray-300">
            Our Mission
          </a>
          <a href="#vision" className="hover:text-gray-300">
            Our Vision
          </a>
          <a href="#services" className="hover:text-gray-300">
            Services
          </a>
          <a href="#why-us" className="hover:text-gray-300">
            Why Us
          </a>
          <a href="#contact" className="hover:text-gray-300">
            Contact
          </a>
        </nav>
        <div className="md:hidden">
          <button className="text-white">
            <Menu size={24} />
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
