import React from "react";
import { BsStack } from "react-icons/bs";
import { HiLightBulb } from "react-icons/hi";
import { CiSettings } from "react-icons/ci";
import { CiDatabase } from "react-icons/ci";
import { motion } from "framer-motion";
import { fadeIn, textVariant } from "../ultils/motion";

const services = [
  {
    icon: <BsStack className="" />,
    title: "UI/UX Design",
    description:
      "Create intuitive and engaging user interfaces that enhance user experience and drive conversions.",
    link: "#learnmore",
  },
  {
    icon: <HiLightBulb className="" />,
    title: "Web Development",
    description:
      "Build responsive and high-performance websites tailored to your business needs using the latest technologies.",
    link: "#learnmore",
  },
  {
    icon: <CiSettings className="" />,
    title: "Digital Marketing",
    description:
      "Boost your online presence and reach your target audience through strategic digital marketing campaigns.",
    link: "#learnmore",
  },
  {
    icon: <CiDatabase className="" />,
    title: "Data Analytics",
    description:
      "Leverage data-driven insights to make informed decisions and optimize your business strategies.",
    link: "#learnmore",
  },
];

const ServicesSection = () => {
  return (
    <section className="container mx-auto py-20  px-4 sm:px-6 lg:px-8">
      <motion.div
        variants={fadeIn("up", 0.3)}
        className="flex flex-col md:flex-row items-center justify-between gap-12 md:gap-24"
      >
        {/* Section Header */}
        <motion.div variants={fadeIn("right", 0.4)} className="w-full md:w-1/2">
          <motion.h2
            variants={textVariant(0.2)}
            className="text-3xl md:text-4xl font-bold mb-6 md:w-4/5"
          >
            Features of support with new shapes{" "}
          </motion.h2>
          <motion.p
            variants={fadeIn("up", 0.5)}
            className="text-gray-600 text-lg mb-4 md:w-4/5"
          >
            Discuss your goals, determine success metrics, identify problems
          </motion.p>
          <motion.div variants={fadeIn("up", 0.6)} className="space-y-4">
            <motion.div className="flex items-center gap-4 mb-2">
              <div className="w-5 h-5 rounded-full bg-green-100 flex items-center justify-center">
                <div className="w-2.5 h-2.5 rounded-full bg-green-600"></div>
              </div>
              <span className="text-gray-600 ">UI design content strategy</span>
            </motion.div>
            <div className="flex items-center gap-4 mb-2">
              <div className="w-5 h-5 rounded-full bg-green-100 flex items-center justify-center">
                <div className="w-2.5 h-2.5 rounded-full bg-green-600"></div>
              </div>
              <span className="text-gray-600 ">Development bring</span>
            </div>
          </motion.div>
          <motion.button
            variants={fadeIn("up", 0.9)}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="mt-8 bg-green-600 text-white py-3 px-8 cursor-pointed rounded-full hover:bg-green-700 trsnsition-color"
          >
            Get Started
          </motion.button>
        </motion.div>
        {/* Section Card or Additional Content */}
        <motion.div
          variants={fadeIn("left", 0.4)}
          className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full md:w-1/2"
        >
          {services.map((service, index) => (
            <motion.div
              key={index}
              variants={fadeIn("up", 0.3 * (index + 1))}
              whileHover={{ scale: 1.05 }}
              className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow h-full flex flex-col hover:scale-105"
            >
              <motion.div
                variants={fadeIn("down", 0.4 * (index + 1))}
                className="text-green-600 text-3xl mb-4"
              >
                {service.icon}
              </motion.div>
              <motion.h3
                variants={textVariant(0.3)}
                className="text-xl font-semibold mb-2"
              >
                {service.title}
              </motion.h3>
              <motion.p
                variants={fadeIn("up", 0.5 * (index + 1))}
                className="text-gray-600 mb-4 flex-grow"
              >
                {service.description}
              </motion.p>
              <motion.a
                variants={fadeIn("up", 0.6 * (index + 1))}
                href={service.link}
                className="text-green-600 font-semibold mt-auto hover:underline"
              >
                Learn More
              </motion.a>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
};

export default ServicesSection;
