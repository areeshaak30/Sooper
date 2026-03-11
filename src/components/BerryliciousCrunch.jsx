import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import pinkBG from "../assets/pngs/pinkBG.png";
import pinkBiscuit from "../assets/pngs/pinkBiscuit.png";

const BerryliciousCrunch = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
    document.body.classList.add("no-scrollbar");
    document.documentElement.style.overflow = "hidden";

    return () => {
      document.body.classList.remove("no-scrollbar");
      document.documentElement.style.overflow = "";
    };
  }, []);

  const containerVariants = {
    hidden: {
      x: "100%",
      opacity: 0,
    },
    visible: {
      x: 0,
      opacity: 1,
      transition: {
        duration: 0.8,
        ease: "easeOut",
        staggerChildren: 0.3,
      },
    },
  };

  const plateVariants = {
    hidden: {
      x: "100%",
      opacity: 0,
    },
    visible: {
      x: 0,
      opacity: 1,
      transition: {
        duration: 0.8,
        ease: "easeOut",
      },
    },
  };

  const textVariants = {
    hidden: {
      x: "100%",
      opacity: 0,
    },
    visible: {
      x: 0,
      opacity: 1,
      transition: {
        duration: 0.8,
        ease: "easeOut",
        delay: 0.2,
      },
    },
  };

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate={isVisible ? "visible" : "hidden"}
      className="fixed inset-0 w-full h-screen overflow-hidden hide-scrollbar"
      style={{
        backgroundImage: `url(${pinkBG})`,
        backgroundSize: "cover",
        backgroundPosition: "center top",
        backgroundRepeat: "no-repeat",
      }}
    >
      <div className="flex flex-col lg:flex-row items-center justify-between h-screen px-4 md:px-8 lg:px-12 xl:px-20 py-8 md:py-12 lg:py-16">
        <motion.div
          variants={plateVariants}
          className="flex-1 flex items-center justify-center lg:justify-start mb-8 lg:mb-0 lg:pr-8"
        >
          <motion.div
            animate={{
              rotate: [0, 360],
            }}
            transition={{
              duration: 20,
              ease: "linear",
              repeat: Infinity,
            }}
            className="relative"
          >
            <img
              src={pinkBiscuit}
              alt="Pink Biscuit Plate"
              className="w-[350px] h-[350px] md:w-80 md:h-80 lg:w-96 lg:h-96 xl:w-[1023px] xl:h-[1023px] max-w-full object-contain drop-shadow-2xl"
            />
          </motion.div>
        </motion.div>

        <motion.div
          variants={textVariants}
          className="flex-1 flex items-center justify-center lg:justify-end lg:pl-8"
        >
          <div className="text-center lg:text-right max-w-lg xl:max-w-2xl">
            <motion.h1
              initial={{ x: "100%", opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
              className="font-baloo2 font-semibold text-white text-2xl md:text-3xl lg:text-4xl xl:text-5xl xl:mt-32 mb-5 md:pr-40 leading-tight text-center md:text-left"
            >
              Launching the newest in our biscuits!
            </motion.h1>
            <motion.p
              initial={{ x: "100%", opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.6, ease: "easeOut" }}
              className="font-baloo2 font-normal text-white text-sm md:text-base lg:text-lg xl:text-xl leading-relaxed text-center xl:pr-[170px]"
            >
              Strawberry Sooper Biscuit brings a fruity twist to the classic
              crunch you love. With its sweet strawberry flavor and crispy
              texture, it's the perfect snack to make every bite more fun and
              delicious.
            </motion.p>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
};

export default BerryliciousCrunch;
