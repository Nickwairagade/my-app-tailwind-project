import { motion } from "framer-motion";
import { fadeIn, textVariant } from "../ultils/motion";
import monitorcardImg from "../assets/monitor-card.webp";
import { GoArrowRight } from "react-icons/go";

const MonitorSection = () => {
  return (
    <motion.section
      variants={fadeIn("up", 0.2)}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true }}
      className="max-w-7xl mx-auto px-4 py-16 md:py-24"
      id="textimonials"
    >
      <div className="flex flex-col md:flex-row items-center justify-between gap-12 md:gap-24 ">
        {/* Section left */}
        <motion.div variants={fadeIn("right", 0.3)} className="w-full md:w-1/2">
          <motion.p
            variants={fadeIn("up", 0.6)}
            className="text-orange-500 font-semibold"
          >
            MONITOR
          </motion.p>
          <motion.h2
            variants={textVariant(0.5)}
            className="text-3xl md:text-4xl fond-bold mt-4 text-gray-800 mb-6 md:w-4/5"
          >
            Introducing best mobile carousels
          </motion.h2>
          <motion.p variants={fadeIn("up", 0.6)} className="text-gray-600 mb-8">
            {" "}
            Before the ship is really back. Round, round, all around the world.
            Round, all around the world. Round, all around the world. Round, all
            around the world
          </motion.p>
          <motion.a
            variants={fadeIn("up", 0.7)}
            href="#"
            className="text-green-500 font-semibold flex item-center gap-2 hover:gap-4 transition-all"
          >
            Learn more about monitoring <GoArrowRight />
          </motion.a>
        </motion.div>

        {/* Section right */}
        <motion.div variants={fadeIn("left", 0.3)} className="md:w-1/2 w-full">
          <motion.div variants={fadeIn("up", 0.4)} className="p-4">
            <motion.img
              variants={fadeIn("up", 0.5)}
              src={monitorcardImg}
              alt="schedule image"
              className="w-full h-auto "
            />
          </motion.div>
        </motion.div>
      </div>
    </motion.section>
  );
};

export default MonitorSection;
