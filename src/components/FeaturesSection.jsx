import React from "react";
import { motion } from "framer-motion";
import { fadeIn, textVariant } from "../ultils/motion";

const features = [
  {
    icon: "🚀",
    title: "Fast Performance",
    description:
      "Experience lightning-fast load times and seamless interactions.",
  },
  {
    icon: "🔒",
    title: "Secure",
    description: "Your data is protected with top-notch security measures.",
  },
  {
    icon: "⚙️",
    title: "Customizable",
    description: "Easily tailor the platform to fit your specific needs.",
  },
  {
    icon: "📈",
    title: "Scalable",
    description:
      "Grow your business without worrying about outgrowing our solutions.",
  },
];

const FeaturesSection = () => {
  return (
    <motion.section
      variants={fadeIn("up", 0.2)}
      initial="hidden"
      whileInView="show"
      className="max-w-7xl mx-auto px-4 py-16 sm:px-6 lg:px-8 "
    >
      {/* heading section */}
      <motion.div variants={fadeIn("up", 0.3)} className="text-center mb-12">
        <motion.h2
          variants={textVariant(0.2)}
          className="text-3xl font-bold mb-4"
        >
          How can we help your business
        </motion.h2>
        <motion.p variants={fadeIn("up", 0.4)} className="text-gray-600 mt-4">
          Our aim is to make you more productive
        </motion.p>
      </motion.div>
      {/* features grid */}

      <motion.div
        variants={fadeIn("up", 0.5)}
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8"
      >
        {features.map((feature, index) => (
          <motion.div
            key={index}
            variants={fadeIn("up", 0.3 * (index + 1))}
            className="flex flex-col items-center p-6 bg-white p-6 rounded-lg shadow hover:shadow-lg transition-shadow"
          >
            <motion.div
              className="w-24 h-24 rounded-full  mb-6 flex items-center justify-center"
              variants={fadeIn("down", 0.4 * (index + 1))}
              style={{
                backgroundColor:
                  index === 0 ? "#F1EFFD" : index === 1 ? "#FEE7E7" : "#FFF3E4",
              }}
            >
              {feature.icon}
            </motion.div>
            <motion.h3
              variants={textVariant(0.3)}
              className="text-xl font-semibold mb-2"
            >
              {feature.title}
            </motion.h3>
            <motion.p
              variants={fadeIn("up", 0.6 * (index + 1))}
              className="text-gray-600"
            >
              {feature.description}
            </motion.p>
          </motion.div>
        ))}
      </motion.div>
      {/* call to action button */}
      <motion.div variants={fadeIn("up", 0.7)} className="text-center mt-12">
        <motion.button
          variants={fadeIn("up", 0.8)}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="mt-12 bg-[#006dca] text-white px-8 py-4 rounded-full hover:bg-[#0a8afa] cursor-pointer transition-all hover:shadow-lg hover:shadow-[#48c8fa] relative"
        >
          See All Features
          <div className="absolute -z-10 w-full h-full rounded-full bg-green-600/30 blur-xl top-0 left-0"></div>
        </motion.button>
      </motion.div>
    </motion.section>
  );
};

export default FeaturesSection;
