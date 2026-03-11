import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import chocolateBG from "../assets/pngs/chocolateBG.png";
import chocolateBiscuit from "../assets/pngs/chocolateBiscuit.png";

const ClassicChocolate = () => {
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
      x: "-100%",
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
      x: "-100%",
      opacity: 0,
      scale: 0.8,
    },
    visible: {
      x: 0,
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
      x: "-100%",
      opacity: 0,
    },
    visible: {
      x: 0,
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
        backgroundImage: `url(${chocolateBG})`,
        backgroundSize: "cover",
        backgroundPosition: "center top",
        backgroundRepeat: "no-repeat",
      }}
    >
      <div className="flex flex-col lg:flex-row items-center justify-between h-[115vh] px-4 md:px-8 lg:px-12 xl:px-20 py-8 md:py-12 lg:py-16">
        <motion.div
          variants={plateVariants}
          className="md:flex-1 flex items-center justify-start lg:justify-start lg:pr-8 xl:pr-0"
        >
          <motion.div
            animate={{
              scale: [1, 1.05, 1],
              rotateZ: [0, 2, 0, -2, 0],
            }}
            transition={{
              duration: 4,
              ease: "easeInOut",
              repeat: Infinity,
            }}
            className="relative xl:ml-[-100px]"
          >
            <img
              src={chocolateBiscuit}
              alt="Chocolate Biscuit"
              className="w-[350px] h-[350px] md:w-64 md:h-64 lg:w-80 lg:h-80 xl:w-[1470px] xl:h-[1125px] max-w-full object-contain drop-shadow-2xl"
            />
          </motion.div>
        </motion.div>

        <motion.div
          variants={textVariants}
          className="flex-1 flex items-center lg:items-center lg:justify-end lg:pl-8 xl:pl-0"
        >
          <div className="text-center lg:text-right max-w-lg xl:max-w-2xl xl:mr-[-50px]">
            <motion.h1
              initial={{ x: "-100%", opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.6, ease: "easeOut" }}
              className="font-baloo2 font-semibold text-white text-2xl md:text-3xl lg:text-4xl xl:text-5xl mb-5 leading-tight md:text-left text-center"
            >
              CLASSIC CHOCOLATE
            </motion.h1>
            <motion.p
              initial={{ x: "-100%", opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.8, ease: "easeOut" }}
              className="font-baloo2 font-normal text-white text-sm md:text-base lg:text-lg xl:text-xl leading-relaxed md:text-left text-center xl:pr-[200px]"
            >
              A step up from Sooper Original? Well, we added chocolate! Sooper
              Classic Chocolate delivers the same mouth-watering joy we all
              love, with an extra chocolatey YUM!
            </motion.p>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
};

export default ClassicChocolate;
