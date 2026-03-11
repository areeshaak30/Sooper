import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import yellowBG from "../assets/pngs/yellowBG.png";
import simpleBiscuit from "../assets/pngs/simpleBiscuit.png";

const TheOriginal = () => {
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
      y: "100%",
      opacity: 0,
    },
    visible: {
      y: 0,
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
      y: "100%",
      opacity: 0,
      scale: 0.8,
    },
    visible: {
      y: 0,
      opacity: 1,
      scale: 1,
      transition: {
        duration: 0.8,
        ease: "easeOut",
        delay: 0.2,
      },
    },
  };

  const textVariants = {
    hidden: {
      y: "100%",
      opacity: 0,
    },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.8,
        ease: "easeOut",
        delay: 0.4,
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
        backgroundImage: `url(${yellowBG})`,
        backgroundSize: "cover",
        backgroundPosition: "center top",
        backgroundRepeat: "no-repeat",
      }}
    >
      <div className="flex flex-col lg:flex-row items-center justify-between h-[130vh] px-4 md:px-8 lg:px-12 xl:px-20 py-8 md:py-12 lg:py-16">
        <motion.div
          variants={plateVariants}
          className="md:flex-1 flex items-center justify-start lg:justify-start lg:pr-8 xl:pr-0"
        >
          <motion.div
            animate={{
              y: [0, -15, 0],
              rotate: [-3, 3, -3],
            }}
            transition={{
              duration: 4,
              ease: "easeInOut",
              repeat: Infinity,
            }}
            className="relative xl:ml-[-100px]"
          >
            <img
              src={simpleBiscuit}
              alt="Simple Biscuit"
              className="w-[350px] h-[350px] md:w-64 md:h-64 lg:w-80 lg:h-80 xl:w-[1470px] xl:h-[1015px] max-w-full object-contain drop-shadow-2xl"
            />
          </motion.div>
        </motion.div>

        <motion.div
          variants={textVariants}
          className="flex-1 flex mt-4 lg:mt-0 lg:items-center lg:justify-end lg:pl-8 xl:pl-0"
        >
          <div className="text-center lg:text-right max-w-lg xl:max-w-2xl xl:mr-[-50px]">
            <motion.h1
              initial={{ y: "100%", opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.6, ease: "easeOut" }}
              className="font-baloo2 font-semibold text-white text-2xl md:text-3xl lg:text-4xl xl:text-5xl mb-5 leading-tight md:text-left text-center"
            >
              THE ORIGINAL
            </motion.h1>
            <motion.p
              initial={{ y: "100%", opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.8, ease: "easeOut" }}
              className="font-baloo2 font-normal text-white text-sm md:text-base lg:text-lg xl:text-xl leading-relaxed text-center md:text-left xl:pr-[170px]"
            >
              The best things in life are simple. That's why Sooper is
              Pakistan's most iconic and cherished biscuit. Each bite is packed
              with heartfelt moments of joy, in a comforting treat with a
              familiar taste. Egg and milk, two perfectly balanced ingredients,
              promising the same great melt-in-the-mouth flavour every single
              time.
            </motion.p>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
};

export default TheOriginal;
