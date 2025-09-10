import React from "react";
import { AiOutlineArrowRight } from "react-icons/ai";
import { motion } from "framer-motion";
import { fadeIn, textVariant } from "../ultils/motion";

const NewsletterSection = () => {
  return (
    <section className="section-container px-4 md:px-0" id="newsletter">
      <motion.div
        variants={fadeIn("up", 0.2)}
        initial="hidden"
        whileInView="show"
        className="bg-blue-600 rounded-2xl overflow-hidden"
      >
        <div className="relative md:px-16 px-6 py-16 md:py-24">
          {/* Section Header */}
          <motion.div
            variants={fadeIn("left", 0.4)}
            className="absolute top-0 right-0 w-1/2 h-full bg-blue-500 clip-path-slant hidden md:block"
          ></motion.div>
          <div className="relative flex flex-col md:flex-row items-center justify-between gap-8 md:gap-0">
            {/* Left Content */}
            <motion.div
              variants={fadeIn("right", 0.5)}
              className="text-white relative z-10 max-w-2xl text-center md:text-left"
            >
              <motion.h2
                variants={textVariant(0.3)}
                className="text-bold text-2xl sm:text-3xl lg:text-4xl fond-medium mb-4"
              >
                Subscribe newsletter
              </motion.h2>
              <motion.p
                variants={fadeIn("up", 0.6)}
                className="text-green-100 text-sm sm-text-base md:w-3/4"
              >
                Best cooks and best delivery guys all at your service. Hot tasty
                food
              </motion.p>
            </motion.div>
            {/* Right Content */}
            <motion.div
              variants={fadeIn("left", 0.5)}
              className="flex flex-col sm:flex-row gap-4 sm:gap-0"
            >
              <motion.input
                variants={fadeIn("right", 0.7)}
                type="email"
                placeholder="Enter your email address"
                className="w-full bg-white sm:w-auto md:w-80 px-4 sm:px-6 py-3 sm:py-4 rounded-xl sm:rounded-l-xl sm:rounded-r-none border-0 focus:outline-none text-gray-800"
              />
              <motion.button
                variants={fadeIn("left", 0.7)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="w-full flex sm:w-auto cursor-pointer items-center gap-3 bg-[#1648a8] text-white px-6 sm:px-8 py-3 sm:py-4 rounded-xl sm:rounded-l-none sm:rounded-r-xl mt-4 sm:mt-0 flex items-center justify-center hover:bg-[#10347a] transition"
              >
                <span>Discover</span>
                <AiOutlineArrowRight className="w-5 h-5 ml-2" />
              </motion.button>
            </motion.div>
          </div>
        </div>
      </motion.div>

      <style>
        {`
          .clip-path-slant {
            clip-path: polygon(20% 0%, 100% 0%, 100% 100%, 0% 100%);
          }
        `}
      </style>
    </section>
  );
};

export default NewsletterSection;
