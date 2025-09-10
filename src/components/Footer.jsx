import React from "react";
import { FaFacebookSquare, FaInstagram, FaWhatsapp } from "react-icons/fa";
import { motion } from "framer-motion";
import { fadeIn, textVariant } from "../ultils/motion";

const footerLink = {
  company: [
    { name: "About", href: "#" },
    { name: "Blog", href: "#" },
    { name: "Careers", href: "#" },
    { name: "Contact", href: "#" },
    { name: "Services", href: "#" },
  ],
  getHelp: [
    { name: "FAQ", href: "#" },
    { name: "Shipping", href: "#" },
    { name: "Returns", href: "#" },
  ],
  support: [
    { name: "Payment Options", href: "#" },
    { name: "Money-back", href: "#" },
    { name: "Returns", href: "#" },
    { name: "Shipping", href: "#" },
  ],
  contact: [
    { name: "123 Street, City, Country", href: "#" },
    { name: "+123 456 7890", href: "#" },
  ],
};
const Footer = () => {
  return (
    <motion.footer
      variants={fadeIn("up", 0.2)}
      initial="hidden"
      whileInView="show"
      className="bg-gray-100"
      id="footer"
    >
      <div className="container mx-auto py-16 px-4 sm:px-6 lg:px-8 text-gray-600">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8">
          <motion.div variants={fadeIn("right", 0.4)} className="lg:col-span-4">
            <motion.div
              variants={fadeIn("down", 0.5)}
              className="flex gap-1 items-center mb-6"
            >
              <div className="flex items-center gap-1 cursor-pointer ">
                <div className="w-4 h-4 bg-blue-500 rounded-full opacity-75 hover:opacity-100 transition-opacity duration-300"></div>
                <div className="w-4 h-4 -ml-2 bg-red-500 rounded-full opacity-100 hover:opacity-75 transition-opacity duration-300"></div>
                <div className="w-4 h-4 -ml-2 bg-green-500 rounded-full opacity-75 hover:opacity-100 transition-opacity duration-300"></div>
              </div>
              <span className="text-xl fond-medium ml-1">The Next Design</span>
            </motion.div>
            <motion.p
              variants={fadeIn("up", 0.6)}
              className="text-gray-600 mb-6"
            >
              The copy warned the Little Blind Text, that where it came from it
              would have been rewritten a thousand times.
            </motion.p>
            <motion.div variants={fadeIn("up", 0.7)} className="flex gap-4">
              <motion.a
                whileHover={{ scale: 1.1 }}
                href="#"
                className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center text-gray-600 hover:bg-blue-600 hover:text-white transition-colors"
              >
                <FaFacebookSquare className="size-5" />
              </motion.a>

              <motion.a
                whileHover={{ scale: 1.1 }}
                href="#"
                className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center text-gray-600 hover:bg-pink-600 hover:text-white transition-colors"
              >
                <FaInstagram className="size-5" />
              </motion.a>

              <motion.a
                whileHover={{ scale: 1.1 }}
                href="#"
                className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center text-gray-600 hover:bg-green-600 hover:text-white transition-colors"
              >
                <FaWhatsapp className="size-5" />
              </motion.a>
            </motion.div>
          </motion.div>
          {/* Footer Navigation */}
          <motion.div variants={fadeIn("left", 0.4)} className="lg:col-span-8 ">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {Object.entries(footerLink).map(
                ([category, links], categoryIndex) => (
                  <motion.div
                    key={category}
                    variants={fadeIn("up", 0.3 * (categoryIndex + 1))}
                    className=""
                  >
                    <motion.h3
                      variants={textVariant(0.2)}
                      className="text-lg font-medium mb-4 uppercase"
                    >
                      {category}
                    </motion.h3>
                    <motion.ul
                      variants={fadeIn("up", 0.4)}
                      className="space-y-3"
                    >
                      {links.map((link, index) => (
                        <motion.li
                          key={index}
                          variants={fadeIn("up", 0.1 * (index + 1))}
                        >
                          <motion.a
                            whileHover={{ x: 5 }}
                            href=""
                            className="text-gray-600 hover:text-gray-900"
                          >
                            {link.name}
                          </motion.a>
                        </motion.li>
                      ))}
                    </motion.ul>
                  </motion.div>
                )
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </motion.footer>
  );
};

export default Footer;
