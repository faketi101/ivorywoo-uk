import React from "react";
import { Facebook, Twitter, Linkedin } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-black text-white pt-12">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <h3 className="text-xl font-bold mb-4">IVORYWOO</h3>
            <p>Your partner in digital transformation.</p>
          </div>
          <div>
            <h3 className="text-xl font-bold mb-4">Links</h3>
            <ul>
              <li className="mb-2">
                <a href="#about" className="hover:text-gray-300">
                  About Us
                </a>
              </li>
              <li className="mb-2">
                <a href="#services" className="hover:text-gray-300">
                  Services
                </a>
              </li>
              <li className="mb-2">
                <a href="#contact" className="hover:text-gray-300">
                  Contact
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="text-xl font-bold mb-4">Follow Us</h3>
            <div className="flex space-x-4">
              <a href="#" className="hover:text-gray-300">
                <Facebook />
              </a>
              <a href="#" className="hover:text-gray-300">
                <Twitter />
              </a>
              <a href="#" className="hover:text-gray-300">
                <Linkedin />
              </a>
            </div>
          </div>
          <div>
            <h3 className="text-xl font-bold mb-4">Contact</h3>
            <p>124 City Road, London</p>
            <p>EC1V 2NX, UK</p>
            <p>info@ivorywoo.com</p>
          </div>
        </div>
        <div className="text-center mt-8 py-4 border-t border-gray-700">
          <p>&copy; 2025 IVORYWOO. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
