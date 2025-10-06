import React, { useState, useEffect } from "react";
import { Menu } from "lucide-react";
import logo from "/logo.png";

const Header = () => {
  const [activeSection, setActiveSection] = useState("");

  useEffect(() => {
    const handleScroll = () => {
      const sections = document.querySelectorAll("section[id]");
      const scrollPosition = window.scrollY + 100;

      sections.forEach((section) => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (
          scrollPosition >= sectionTop &&
          scrollPosition < sectionTop + sectionHeight
        ) {
          setActiveSection(section.getAttribute("id"));
        }
      });
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className="bg-primary text-black shadow-md sticky top-0 z-50">
      <div className="container mx-auto px-6 py-4 flex justify-between items-center">
        <div className="flex items-center space-x-3">
          <img src={logo} alt="Ivorywoo Logo" className="h-10" />
          <h1 className="text-xl font-bold text-blue-800">IVORYWOO</h1>
        </div>
        <nav className="hidden md:flex space-x-8">
          {[
            { href: "about", text: "About Us" },
            { href: "mission", text: "Our Mission" },
            { href: "vision", text: "Our Vision" },
            { href: "services", text: "Services" },
            { href: "why-us", text: "Why Us" },
            { href: "contact", text: "Contact" },
          ].map((link) => (
            <a
              key={link.href}
              href={`#${link.href}`}
              className={`relative hover:text-gray-300 group ${
                activeSection === link.href ? "text-blue-600" : ""
              }`}
            >
              {link.text}
              <span
                className={`absolute bottom-0 left-0 w-full h-0.5 bg-blue-500 transform transition-transform ${
                  activeSection === link.href
                    ? "scale-x-100"
                    : "scale-x-0 group-hover:scale-x-100"
                }`}
              ></span>
            </a>
          ))}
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
