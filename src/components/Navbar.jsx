import { useState } from "react";
import { HiMenu, HiX } from "react-icons/hi";
import { motion } from "framer-motion";
import { fadeIn } from "../ultils/motion";

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [active, setActive] = useState("#Home");
  const navLinks = [
    { href: "#home", label: "Home" },
    { href: "#about", label: "About" },
    { href: "#services", label: "Services" },
    { href: "#textimonials", label: "textimonials" },
  ];
  return (
    <>
      <motion.nav
        variants={fadeIn("down", 0.2)}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        className="fixed top-0 left-0 right-0 bg-white/90 blackdrop-blur-sm z-90 border-b border-gray-200 shadow-sm"
      >
        <div className="w-full container mx-auto flex item-center justify-between py-2 px-4 sm:px-6 lg:px-8 md:h-20 h-16">
          {/* Logo */}
          <div className="flex items-center gap-1 cursor-pointer ">
            <div className="w-4 h-4 bg-blue-500 rounded-full opacity-75 hover:opacity-100 transition-opacity duration-300"></div>
            <div className="w-4 h-4 -ml-2 bg-red-500 rounded-full opacity-100 hover:opacity-75 transition-opacity duration-300"></div>
            <div className="w-4 h-4 -ml-2 bg-green-500 rounded-full opacity-75 hover:opacity-100 transition-opacity duration-300"></div>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden p-2 "
          >
            {isMenuOpen ? <HiX className="size-6" /> : <HiMenu />}
          </button>

          {/* Navigation Links */}
          <div className="hidden md:flex space-x-6 items-center">
            {navLinks.map((link, index) => (
              <a
                key={index}
                href={link.href}
                className={`text-sm font-medium relative after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-0 hover:after:w-full after:bg-[#006dca] after:transition-all ${
                  active === link.href
                    ? "text-[#006dca] after:w-full"
                    : "text-gray-600 hover:text-[#006dca]"
                }`}
                onClick={() => setActive(link.href)}
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Action Buttons */}
          <button className="hidden md:block bg-[#006dca] text-white px-6 py-2.5 rounded-lg fond-mdium hover:bg-[#0a8afa] transition-colors duration-300 hover:shadow-lg hover:shadow-green-300/30">
            <a href="#newsletter">Get In Touch</a>
          </button>
        </div>
        {/* Mobile Menu items */}
        {isMenuOpen && (
          <div className="md:hidden bg-white/90 backdrop-blur-sm border-t border-gray-200 shadow-sm">
            <div className="flex flex-col space-y-4 p-4">
              {navLinks.map((link, index) => (
                <a
                  key={index}
                  href={link.href}
                  className={`text-sm font-medium relative after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-0 hover:after:w-full after:bg-green-500 after:transition-all ${
                    active === link.href
                      ? "text-green-600 after:w-full"
                      : "text-gray-600 hover:text-green-600"
                  }`}
                  onClick={() => {
                    setActive(link.href);
                    setIsMenuOpen(false); // Close menu on link click
                  }}
                >
                  {link.label}
                </a>
              ))}
              <button className="bg-green-500 text-white px-6 py-2.5 rounded-lg fond-mdium hover:bg-green-600 transition-colors duration-300 hover:shadow-lg hover:shadow-green-300/30 mt-2">
                <a href="#newsletter">Get In Touch</a>
              </button>
            </div>
          </div>
        )}
      </motion.nav>
    </>
  );
};
export default Navbar;
