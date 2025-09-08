import { motion } from "framer-motion";
import { fadeIn, textVariant } from "../ultils/motion";

const PurposeSection = () => {
  const features = [
    {
      icon: "🟣",
      title: "Built for impact",
      description: "Our tools are designed to help you make a difference.",
    },
    {
      icon: "🔴",
      title: "Collaborate easily",
      description: "Work together seamlessly with our collaboration features.",
    },
  ];
  return (
    <section className="w-full bg-gray-50 py-16 px-4 sm:px-6 lg:px-8 ">
      <div className="max-w-7xl mx-auto ">
        <motion.div
          variants={fadeIn("right", 0.2)}
          initial="hidden"
          whileInView="show"
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
        >
          {/*hedaing section */}
          <motion.div className="">
            <motion.p className="text-sm text-purple-600 font-medium mb-2">
              ACHIEVE MORE
            </motion.p>
            <motion.h2 variants={textVariant(0.5)} className="text-3xl md:w-4/5 w-full md:text-4xl font-bold text-gray-900">
              Purpose of a convay is to keep your team
            </motion.h2>
          </motion.div>
          {/* bullet section */}
          <motion.div className="col-span-2 grid grid-cols-1 md:grid-cols-2 justify-between gap-8 ">
            {features.map((features, index) => {
              return (
                <div className="flex items-start space-x-4" key={index}>
                  <div className="w-12 h-12 flex items-center justify-center rounded-lg">
                    {features.icon}
                  </div>
                  <div className="flex flex-col gap-2">
                    <motion.h3 variants={textVariant(0.3)} className="text-xl font-semibold text-gray-900 mb-2">
                      {features.title}
                    </motion.h3>
                    <motion.p  variants={fadeIn('up', 0.4)} className="text-gray-600">{features.description}</motion.p>
                  </div>
                </div>
              );
            })}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default PurposeSection;
